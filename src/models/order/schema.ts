import { z } from "zod";

export const orderSchema = z.object({
  owner: z.object({
    phone: z.string(),
    address: z.string(),
  }),
  items: z.array(
    z.object({
      id: z.number(),
      price: z.number(),
      count: z.number(),
    })
  ),
});

import type { infer as ZodInfer } from "zod";
export type TOrder = ZodInfer<typeof orderSchema>;
