import { z } from "zod";

export type UsgsPointGeometry = {
  x: number;
  y: number;
};

export const UsgsElevationSchema = z.object({
  location: z.object({
    x: z.number(),
    y: z.number(),
    spatialReference: z.object({ wkid: z.number(), latestWkid: z.number() }),
  }),
  locationId: z.number(),
  value: z.number(),
  rasterId: z.number(),
  resolution: z.number(),
});

export type UsgsElevationResponse = z.infer<typeof UsgsElevationSchema>;
