import { z } from "zod";

export const courseLevels = ["Begineer", "Intermediate", "Advanced"] as const;
export const courseStatus = ["Draft", "Published", "Archived"] as const;


export const courseCategories = [' Development', "Business", "Finance", "It & Software", "Design"," Marketing", "Music", "Teaching &Academics", "Health & Fitness"];


export const courseSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be atleast 3 character long" })
    .max(150, { message: "Title must be at most 150 character long" }),
  description: z
    .string()
    .min(10, { message: "Description must be atleast 10 character long" }),
  price: z.coerce.number().min(1, { message: "Price must be positive number" }),
  fileKey: z.string().min(1, { message: "File is required" }),
  duration: z.coerce
    .number()
    .min(1, { message: "Duration must be at least 1 hour" }),
  level: z.enum(courseLevels, { message: "Level is required" }),
  category: z.enum(courseCategories, {message:"Category is required "}),
  smallDescription: z
    .string()
    .min(3, { message: "Small description  must be atleast 3 character long" })
    .max(200, {
      message: "Small description must be atmost 200 character long",
    }),
  slug: z
    .string()
    .min(3, { message: "Slug must be at least 3 character long" }),
  status: z.enum(courseStatus, { message: "Status is required" }),
});

export type CourseSchemaType = z.infer<typeof courseSchema>;
