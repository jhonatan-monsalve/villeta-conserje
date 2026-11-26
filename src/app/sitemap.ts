import { MetadataRoute } from 'next'
import { getSortedPostsData } from '@/lib/blog'
import { SITE_CONFIG } from '@/lib/config/siteConfig'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://villetaconserje.com'

    // Base pages (sin lastModified: no hay fecha real de edición y la de compilación engaña a Google)
    const routes = ['', '/blog', '/valoracion', '/administracion-airbnb-villeta', '/privacidad', '/terminos'].map((route) => ({
        url: `${baseUrl}${route}`,
        changeFrequency: 'monthly' as const,
        priority: route === '' ? 1 : (route === '/valoracion' || route === '/administracion-airbnb-villeta') ? 0.9 : 0.8,
    }))

    // Properties
    const propertyRoutes = (SITE_CONFIG.properties || []).map((property) => ({
        url: `${baseUrl}/propiedades/${property.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))

    // Blog posts
    const blogPosts = getSortedPostsData().map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated || post.date),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
    }))

    return [...routes, ...propertyRoutes, ...blogPosts]
}
