import { z } from 'zod';

/**
 * Base pagination query schema
 * Digunakan ulang oleh semua module
 */
export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
