import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getServices,
  getProjects,
  getFeaturedProjects,
  getTeamMembers,
  getArticles,
  getLatestArticles,
  getArticleBySlug,
  getArticlesByCategory,
  getArticleComments,
  getMessages,
  getTestimonials,
  getTechnologies,
  getTechnologiesByCategory,
} from "./db.helpers";
import { messages as messagesTable, comments as commentsTable } from "../drizzle/schema";
import { getDb } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Content APIs
  content: router({
    services: router({
      list: publicProcedure.query(() => getServices()),
    }),
    projects: router({
      list: publicProcedure.query(() => getProjects()),
      featured: publicProcedure.query(() => getFeaturedProjects()),
    }),
    team: router({
      list: publicProcedure.query(() => getTeamMembers()),
    }),
    articles: router({
      list: publicProcedure.query(() => getArticles(true)),
      latest: publicProcedure.input(z.object({ limit: z.number().default(3) })).query(({ input }) => getLatestArticles(input.limit)),
      bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(({ input }) => getArticleBySlug(input.slug)),
      byCategory: publicProcedure.input(z.object({ category: z.string() })).query(({ input }) => getArticlesByCategory(input.category)),
    }),
    comments: router({
      byArticle: publicProcedure.input(z.object({ articleId: z.number() })).query(({ input }) => getArticleComments(input.articleId)),
      add: publicProcedure
        .input(
          z.object({
            articleId: z.number(),
            authorName: z.string().min(1),
            authorEmail: z.string().email(),
            content: z.string().min(1),
          })
        )
        .mutation(async ({ input }) => {
          const db = await getDb();
          if (!db) throw new Error("Database not available");
          await db.insert(commentsTable).values(input);
          return { success: true };
        }),
    }),
    testimonials: router({
      list: publicProcedure.query(() => getTestimonials(true)),
    }),
    technologies: router({
      list: publicProcedure.query(() => getTechnologies()),
      byCategory: publicProcedure.input(z.object({ category: z.string() })).query(({ input }) => getTechnologiesByCategory(input.category)),
    }),
  }),

  // Contact Form
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          phone: z.string().optional(),
          subject: z.string().min(1),
          message: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        await db.insert(messagesTable).values(input);
        
        // Notify owner
        await notifyOwner({
          title: "New Contact Form Submission",
          content: `New message from ${input.name} (${input.email}):\n\nSubject: ${input.subject}\n\n${input.message}`,
        });
        
        return { success: true };
      }),
    list: protectedProcedure.query(() => getMessages()),
  }),
});

export type AppRouter = typeof appRouter;
