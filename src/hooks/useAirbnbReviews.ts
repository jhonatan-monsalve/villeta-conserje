export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  quote: string;
  meta: string;
  airbnbUrl: string;
}

const FALLBACK_REVIEWS: ReviewItem[] = [
  {
    id: 'rev_katherine',
    author: 'Katherine',
    location: 'Ginebra, Suiza',
    rating: 5,
    quote: 'Casa Bambu es un lugar muy especial. La casa está muy tranquila arrodeado por arboles y al lado del río. Yennifer era una anfitrión excelente, muy pendiente a todo lo que necesitaremos y también hizo todo lo posible para facilitar el trabajo de organizar un fin de semana con varias familias. Muchas gracias, esperamos volver pronto!!',
    meta: 'Hace 1 semana · Con niños',
    airbnbUrl: 'https://www.airbnb.com.co/rooms/1402264507691687773'
  },
  {
    id: 'rev_1',
    author: 'Andrea',
    location: 'Bogotá, Colombia',
    rating: 5,
    quote: 'Es un lugar increíble, la mejor opción para desconectarse del ruido y muy cerca del río, hace la experiencia aún más acogedora, espero volver en algún momento a este lugar soñado, tiene una atención al detalle única, Jennifer es increíblemente amable y fue muy fácil la comunicación ante cualquier duda respuestas al instante.',
    meta: 'Hace 2 semanas · En grupo',
    airbnbUrl: 'https://www.airbnb.com.co/rooms/1402264507691687773'
  },
  {
    id: 'rev_2',
    author: 'Deivy',
    location: 'Bogotá, Colombia',
    rating: 5,
    quote: 'Un lugar muy divino, todo impecable, súper equipada con excelente ambientación y un anfitrión súper amable... La verdad está en mi top 3 de lugar que volvería a visitar sin duda alguna.. Cabe destacar que la persona de la cocina muy limpia y cocina delicioso. Súper mega recomendados',
    meta: 'Hace 3 semanas · En grupo',
    airbnbUrl: 'https://www.airbnb.com.co/rooms/1402264507691687773'
  }
];

/**
 * Reseñas destacadas de la portada. La tabla airbnb_reviews no existe en Supabase,
 * así que se usan directamente las reseñas reales de respaldo, sin petición de red.
 * Se conserva el parámetro listingId para no cambiar la firma del hook.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function useAirbnbReviews(listingId: string = '1402264507691687773') {
  return { reviews: FALLBACK_REVIEWS, loading: false };
}
