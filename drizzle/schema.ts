import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, decimal, longtext } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Services Table
export const services = mysqlTable("services", {
  id: int("id").autoincrement().primaryKey(),
  titleAr: varchar("titleAr", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }).notNull(),
  descriptionAr: longtext("descriptionAr").notNull(),
  descriptionEn: longtext("descriptionEn").notNull(),
  iconUrl: varchar("iconUrl", { length: 500 }),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Service = typeof services.$inferSelect;
export type InsertService = typeof services.$inferInsert;

// Projects Table
export const projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(),
  titleAr: varchar("titleAr", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }).notNull(),
  descriptionAr: longtext("descriptionAr").notNull(),
  descriptionEn: longtext("descriptionEn").notNull(),
  imageUrl: varchar("imageUrl", { length: 500 }),
  technologies: text("technologies"), // JSON array as string
  clientName: varchar("clientName", { length: 255 }),
  projectUrl: varchar("projectUrl", { length: 500 }),
  completionDate: timestamp("completionDate"),
  featured: boolean("featured").default(false),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;

// Team Members Table
export const teamMembers = mysqlTable("teamMembers", {
  id: int("id").autoincrement().primaryKey(),
  nameAr: varchar("nameAr", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }).notNull(),
  positionAr: varchar("positionAr", { length: 255 }).notNull(),
  positionEn: varchar("positionEn", { length: 255 }).notNull(),
  bioAr: longtext("bioAr"),
  bioEn: longtext("bioEn"),
  photoUrl: varchar("photoUrl", { length: 500 }),
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 20 }),
  socialLinks: text("socialLinks"), // JSON object as string
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TeamMember = typeof teamMembers.$inferSelect;
export type InsertTeamMember = typeof teamMembers.$inferInsert;

// Articles/Blog Posts Table
export const articles = mysqlTable("articles", {
  id: int("id").autoincrement().primaryKey(),
  titleAr: varchar("titleAr", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }).notNull(),
  slugAr: varchar("slugAr", { length: 255 }).notNull().unique(),
  slugEn: varchar("slugEn", { length: 255 }).notNull().unique(),
  contentAr: longtext("contentAr").notNull(),
  contentEn: longtext("contentEn").notNull(),
  excerptAr: varchar("excerptAr", { length: 500 }),
  excerptEn: varchar("excerptEn", { length: 500 }),
  featuredImageUrl: varchar("featuredImageUrl", { length: 500 }),
  categoryAr: varchar("categoryAr", { length: 100 }),
  categoryEn: varchar("categoryEn", { length: 100 }),
  authorId: int("authorId"),
  published: boolean("published").default(false),
  publishedAt: timestamp("publishedAt"),
  viewCount: int("viewCount").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Article = typeof articles.$inferSelect;
export type InsertArticle = typeof articles.$inferInsert;

// Comments Table
export const comments = mysqlTable("comments", {
  id: int("id").autoincrement().primaryKey(),
  articleId: int("articleId").notNull(),
  authorName: varchar("authorName", { length: 255 }).notNull(),
  authorEmail: varchar("authorEmail", { length: 255 }).notNull(),
  content: longtext("content").notNull(),
  approved: boolean("approved").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Comment = typeof comments.$inferSelect;
export type InsertComment = typeof comments.$inferInsert;

// Messages/Contact Form Table
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  subject: varchar("subject", { length: 255 }).notNull(),
  message: longtext("message").notNull(),
  read: boolean("read").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

// Testimonials Table
export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  clientNameAr: varchar("clientNameAr", { length: 255 }).notNull(),
  clientNameEn: varchar("clientNameEn", { length: 255 }).notNull(),
  companyAr: varchar("companyAr", { length: 255 }),
  companyEn: varchar("companyEn", { length: 255 }),
  contentAr: longtext("contentAr").notNull(),
  contentEn: longtext("contentEn").notNull(),
  rating: int("rating").default(5),
  photoUrl: varchar("photoUrl", { length: 500 }),
  projectId: int("projectId"),
  approved: boolean("approved").default(false),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

// Technologies/Programming Languages Table
export const technologies = mysqlTable("technologies", {
  id: int("id").autoincrement().primaryKey(),
  nameAr: varchar("nameAr", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }).notNull(),
  descriptionAr: longtext("descriptionAr"),
  descriptionEn: longtext("descriptionEn"),
  iconUrl: varchar("iconUrl", { length: 500 }),
  category: varchar("category", { length: 100 }), // e.g., 'frontend', 'backend', 'database', 'mobile'
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Technology = typeof technologies.$inferSelect;
export type InsertTechnology = typeof technologies.$inferInsert;