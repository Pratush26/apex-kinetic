import { pgTable, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { category } from "./category";

export const expense = pgTable("expense", {
  id: text("id").primaryKey(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  categoryId: text("category_id").references(() => category.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Expense = typeof expense.$inferSelect;
export type NewExpense = typeof expense.$inferInsert;
