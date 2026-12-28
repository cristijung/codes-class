import type { z } from "zod";

import type { erasEnum, forceSideEnum, tributeSchema } from "./tribute.schema";

export type Era = z.infer<typeof erasEnum>;
export type foceSide = z.infer<typeof forceSideEnum>;
export type TributeFormData = z.infer<typeof tributeSchema>;

export interface Tribute extends TributeFormData {
  id: string;
  createdAt: string;
}
