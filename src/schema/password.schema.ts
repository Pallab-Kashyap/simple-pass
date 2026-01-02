import * as z from "zod";
import { id } from "zod/locales";

export const SiteCredentialSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  title: z.string().min(1).max(100),
  username: z.string().min(1).max(100).optional(),
  password: z.string().min(1).max(255),
  url: z.string().url().optional(),
  notes: z.string().max(500).optional(),
});

export const CreateSiteCredentialSchema = z.object({
    title: z.string().min(1).max(100),
    username: z.string().min(1).max(100).optional(),
    password: z.string().min(1).max(255),
    url: z.string().url().optional(),
    notes: z.string().max(500).optional(),
})

export const UpdateSiteCredentialSchema = z.object({
    title: z.string().min(1).max(100).optional(),
    username: z.string().min(1).max(100).optional(),
    password: z.string().min(1).max(255).optional(),
    url: z.string().url().optional(),
    notes: z.string().max(500).optional(),
})

export type SiteCredential = z.infer<typeof SiteCredentialSchema>;
export type CreateSiteCredentialInput = z.infer<typeof CreateSiteCredentialSchema>;
export type UpdateSiteCredentialInput = z.infer<typeof UpdateSiteCredentialSchema>;
