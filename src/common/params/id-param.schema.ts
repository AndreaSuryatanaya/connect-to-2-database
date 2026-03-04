import { z } from 'zod';

/**
 * Generic numeric ID param
 * Bisa dipakai di semua controller
 */
export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type IdParam = z.infer<typeof idParamSchema>;
