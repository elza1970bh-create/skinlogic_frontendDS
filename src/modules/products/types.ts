import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.enum(['CLEANSER', 'MOISTURIZER', 'SERUM', 'SUNSCREEN', 'TREATMENT']),
  imageUrl: z.string().optional(),
  affiliateUrl: z.string().optional(),
  active: z.boolean()
});

export type Product = z.infer<typeof ProductSchema>;

export interface ProductFilter {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}