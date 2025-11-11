import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().max(100).optional(),
  email: z.string().email(),
  source: z.string().max(100).optional(),
  opt_in: z.boolean().optional(),
  utm_source: z.string().max(200).optional(),
  utm_campaign: z.string().max(200).optional(),
  meta: z.record(z.any()).optional(),
});
