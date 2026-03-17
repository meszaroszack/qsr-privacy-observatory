import { pgTable, text, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Static data app - no DB needed, schema just for type definitions
export const geoFindings = pgTable("geo_findings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  chainSlug: text("chain_slug").notNull(),
  geo: text("geo").notNull(), // ca, eu, ga
  homepageScreenshot: text("homepage_screenshot"),
  privacyScreenshot: text("privacy_screenshot"),
  bannerDetected: boolean("banner_detected").default(false),
  notes: text("notes"),
});

export const insertGeoFindingsSchema = createInsertSchema(geoFindings).omit({ id: true });
export type InsertGeoFindings = z.infer<typeof insertGeoFindingsSchema>;
export type GeoFindings = typeof geoFindings.$inferSelect;
