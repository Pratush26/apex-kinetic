import { pgTable, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { pgEnum } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { subscription } from "./subscription";
import { users } from "./users";

export const paymentStatusEnum = pgEnum("payment_status", [
  "paid",
  "pending",
  "cancelled",
]);

export const payment = pgTable("payment", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  subscriptionId: text("subscription_id").references(() => subscription.id),
  paidById: text("paid_by_id").references(() => users.id),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  discount: numeric("discount", { precision: 10, scale: 2 })
    .default(sql`0`)
    .notNull(),
  due: numeric("due", { precision: 10, scale: 2 })
    .default(sql`0`)
    .notNull(),
  method: text("method").notNull(),
  status: paymentStatusEnum("status").default("pending").notNull(),
  note: text("note"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Payment = typeof payment.$inferSelect;
export type NewPayment = typeof payment.$inferInsert;
