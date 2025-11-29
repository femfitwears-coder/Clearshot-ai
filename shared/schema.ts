import { z } from "zod";

export const toolTypes = ["remove-bg", "remove-object", "enhance"] as const;
export type ToolType = typeof toolTypes[number];

export const imageProcessingRequestSchema = z.object({
  toolType: z.enum(toolTypes),
  quality: z.enum(["web", "hd"]).default("web"),
});

export type ImageProcessingRequest = z.infer<typeof imageProcessingRequestSchema>;

export const imageProcessingResponseSchema = z.object({
  success: z.boolean(),
  processedImageUrl: z.string().optional(),
  originalImageUrl: z.string().optional(),
  error: z.string().optional(),
  processingTime: z.number().optional(),
});

export type ImageProcessingResponse = z.infer<typeof imageProcessingResponseSchema>;

export const creditCheckResponseSchema = z.object({
  credits: z.number(),
  canDownloadHD: z.boolean(),
});

export type CreditCheckResponse = z.infer<typeof creditCheckResponseSchema>;

export const uploadValidation = {
  maxFileSize: 25 * 1024 * 1024,
  allowedTypes: ["image/jpeg", "image/png", "image/webp"],
  allowedExtensions: [".jpg", ".jpeg", ".png", ".webp"],
};

export const users = null;
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
