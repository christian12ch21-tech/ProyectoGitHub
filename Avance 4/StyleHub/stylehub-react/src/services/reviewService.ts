import type { ProductReview } from '../types';
import { http } from './http';

export async function getReviews(productId: number): Promise<ProductReview[]> {
  const { data } = await http.get<ProductReview[]>('/reviews', { params: { productId, _sort: 'date', _order: 'desc' } });
  return data;
}
export async function getAllReviews(): Promise<ProductReview[]> {
  const { data } = await http.get<ProductReview[]>('/reviews', { params: { _sort: 'date', _order: 'desc' } });
  return data;
}
export async function createReview(review: Omit<ProductReview, 'id'>): Promise<ProductReview> {
  const { data } = await http.post<ProductReview>('/reviews', review);
  return data;
}
