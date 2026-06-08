import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { category } from "./category";

export const blog = pgTable("blog", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  image: text("image"),
  content: text("content").notNull(),
  categoryId: text("category_id").references(() => category.id),
  author: text("author").notNull(),
  email: text("email"),
  authorImg: text("author_img"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Blog = typeof blog.$inferSelect;
export type NewBlog = typeof blog.$inferInsert;
