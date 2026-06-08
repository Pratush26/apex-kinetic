import { pgTable, text, numeric, boolean, timestamp } from "drizzle-orm/pg-core";

export const packages = pgTable("packages", {
  id: text("id").primaryKey(),
  monthlyPrice: numeric("monthly_price", { precision: 10, scale: 2 }).notNull(),
  annualPrice: numeric("annual_price", { precision: 10, scale: 2 }).notNull(),
  monthlyOfferPrice: numeric("monthly_offer_price", {
    precision: 10,
    scale: 2,
  }),
  annualOfferPrice: numeric("annual_offer_price", { precision: 10, scale: 2 }),
  title: text("title").notNull(),
  description: text("description"),
  points: text("points").array().default([]).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Package = typeof packages.$inferSelect;
export type NewPackage = typeof packages.$inferInsert;
