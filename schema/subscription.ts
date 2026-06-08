import { pgTable, text, numeric, date, timestamp } from "drizzle-orm/pg-core";
import { pgEnum } from "drizzle-orm/pg-core";
import { users } from "./users";
import { packages } from "./packages";

export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "active",
  "pending",
  "cancelled",
]);

export const subscription = pgTable("subscription", {
  id: text("id").primaryKey(),
  packageId: text("package_id")
    .notNull()
    .references(() => packages.id),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  startingDate: date("starting_date").notNull(),
  endingDate: date("ending_date").notNull(),
  status: subscriptionStatusEnum("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Subscription = typeof subscription.$inferSelect;
export type NewSubscription = typeof subscription.$inferInsert;
