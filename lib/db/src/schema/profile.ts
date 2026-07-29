import { pgTable, serial, jsonb, boolean } from "drizzle-orm/pg-core";

export const profilesTable = pgTable("profiles", {
  id: serial("id").primaryKey(),
  socialLinks: jsonb("social_links").notNull().default([]),
  education: jsonb("education").notNull().default([]),
  workExperience: jsonb("work_experience").notNull().default([]),
  skills: jsonb("skills").notNull().default([]),
  certifications: jsonb("certifications").notNull().default([]),
  profileComplete: boolean("profile_complete").notNull().default(true),
});

export type Profile = typeof profilesTable.$inferSelect;
export type InsertProfile = typeof profilesTable.$inferInsert;
