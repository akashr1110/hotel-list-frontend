import { z } from "zod";

const hotelSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(55, "Title is too long"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  latitude: z
    .number({ invalid_type_error: "Latitude is required" })
    .min(-90)
    .max(90),
  longitude: z
    .number({ invalid_type_error: "Longitude is required" })
    .min(-180)
    .max(180),
  price: z.number({ invalid_type_error: "Price is required" }).positive(),
  image: z.any().optional(),
});

export default hotelSchema;
