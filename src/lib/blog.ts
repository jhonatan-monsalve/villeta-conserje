import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export interface BlogPost {
    slug: string;
    title: string;
    /** Título corto para la etiqueta <title> (opcional; si falta se usa title). */
    seoTitle?: string;
    excerpt: string;
    date: string;
    /** Fecha de la última actualización real (opcional; la usa el sitemap como lastmod). */
    updated?: string;
    image: string;
    /** Parte de la imagen que se conserva al recortarla en tarjetas (CSS object-position). */
    imagePosition?: string;
    author: string;
    readTime: string;
    category: string;
    content: string;
}

export function getSortedPostsData(): Omit<BlogPost, 'content'>[] {
    const fileNames = fs.readdirSync(postsDirectory);
    const allPostsData = fileNames.map((fileName) => {
        const slug = fileName.replace(/\.md$/, '');
        const fullPath = path.join(postsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const matterResult = matter(fileContents);

        return {
            slug,
            ...(matterResult.data as Omit<BlogPost, 'slug' | 'content'>),
        };
    });

    return allPostsData.sort((a, b) => {
        if (new Date(a.date) < new Date(b.date)) {
            return 1;
        } else {
            return -1;
        }
    });
}

export async function getPostData(slug: string): Promise<BlogPost | null> {
    try {
        const fullPath = path.join(postsDirectory, `${slug}.md`);
        if (!fs.existsSync(fullPath)) {
            return null;
        }
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const matterResult = matter(fileContents);

        return {
            slug,
            content: matterResult.content,
            ...(matterResult.data as Omit<BlogPost, 'slug' | 'content'>),
        };
    } catch (error) {
        console.error(`Error al leer el post ${slug}:`, error);
        return null;
    }
}

export function getAllPostSlugs() {
    const fileNames = fs.readdirSync(postsDirectory);
    return fileNames.map((fileName) => {
        return {
            params: {
                slug: fileName.replace(/\.md$/, ''),
            },
        };
    });
}
