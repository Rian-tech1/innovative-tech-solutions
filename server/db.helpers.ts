import { eq, desc, and, like } from "drizzle-orm";
import {
  services,
  projects,
  teamMembers,
  articles,
  comments,
  messages,
  testimonials,
  technologies,
  type Service,
  type Project,
  type TeamMember,
  type Article,
  type Comment,
  type Message,
  type Testimonial,
  type Technology,
} from "../drizzle/schema";
import { getDb } from "./db";

// ============ SERVICES ============
export async function getServices(): Promise<Service[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(services).orderBy(services.order);
}

export async function getServiceById(id: number): Promise<Service | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(services).where(eq(services.id, id)).limit(1);
  return result[0];
}

// ============ PROJECTS ============
export async function getProjects(): Promise<Project[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(projects).orderBy(desc(projects.createdAt));
}

export async function getFeaturedProjects(limit = 6): Promise<Project[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(projects)
    .where(eq(projects.featured, true))
    .orderBy(projects.order, desc(projects.createdAt))
    .limit(limit);
}

export async function getProjectById(id: number): Promise<Project | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  return result[0];
}

// ============ TEAM MEMBERS ============
export async function getTeamMembers(): Promise<TeamMember[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(teamMembers).orderBy(teamMembers.order);
}

export async function getTeamMemberById(id: number): Promise<TeamMember | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  return result[0];
}

// ============ ARTICLES ============
export async function getArticles(published = true): Promise<Article[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = published ? [eq(articles.published, true)] : [];
  return db.select().from(articles).where(conditions.length > 0 ? and(...conditions) : undefined).orderBy(desc(articles.publishedAt));
}

export async function getLatestArticles(limit = 3, published = true): Promise<Article[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = published ? [eq(articles.published, true)] : [];
  return db
    .select()
    .from(articles)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.slugEn, slug))
    .limit(1);
  if (result[0]) return result[0];

  const resultAr = await db
    .select()
    .from(articles)
    .where(eq(articles.slugAr, slug))
    .limit(1);
  return resultAr[0];
}

export async function getArticlesByCategory(category: string, published = true): Promise<Article[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = [
    like(articles.categoryEn, `%${category}%`),
  ];
  if (published) {
    conditions.push(eq(articles.published, true));
  }
  return db
    .select()
    .from(articles)
    .where(and(...conditions))
    .orderBy(desc(articles.publishedAt));
}

export async function getArticleById(id: number): Promise<Article | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
  return result[0];
}

// ============ COMMENTS ============
export async function getArticleComments(articleId: number, approved = true): Promise<Comment[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = [eq(comments.articleId, articleId)];
  if (approved) {
    conditions.push(eq(comments.approved, true));
  }
  return db
    .select()
    .from(comments)
    .where(and(...conditions))
    .orderBy(desc(comments.createdAt));
}

export async function getCommentById(id: number): Promise<Comment | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(comments).where(eq(comments.id, id)).limit(1);
  return result[0];
}

// ============ MESSAGES ============
export async function getMessages(unreadOnly = false): Promise<Message[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = unreadOnly ? [eq(messages.read, false)] : [];
  return db
    .select()
    .from(messages)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(messages.createdAt));
}

export async function getMessageById(id: number): Promise<Message | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(messages).where(eq(messages.id, id)).limit(1);
  return result[0];
}

// ============ TESTIMONIALS ============
export async function getTestimonials(approved = true): Promise<Testimonial[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = approved ? [eq(testimonials.approved, true)] : [];
  return db
    .select()
    .from(testimonials)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(testimonials.order, desc(testimonials.createdAt));
}

export async function getTestimonialById(id: number): Promise<Testimonial | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(testimonials).where(eq(testimonials.id, id)).limit(1);
  return result[0];
}

// ============ TECHNOLOGIES ============
export async function getTechnologies(): Promise<Technology[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(technologies).orderBy(technologies.order);
}

export async function getTechnologiesByCategory(category: string): Promise<Technology[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(technologies)
    .where(eq(technologies.category, category))
    .orderBy(technologies.order);
}

export async function getTechnologyById(id: number): Promise<Technology | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(technologies).where(eq(technologies.id, id)).limit(1);
  return result[0];
}
