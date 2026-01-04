import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { Streamdown } from "streamdown";

export default function BlogArticle() {
  const { language, t, dir } = useLanguage();
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const { data: article, isLoading: articleLoading } = trpc.content.articles.bySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

  const { data: comments, isLoading: commentsLoading } = trpc.content.comments.byArticle.useQuery(
    { articleId: article?.id || 0 },
    { enabled: !!article?.id }
  );

  const [commentForm, setCommentForm] = useState({
    authorName: "",
    authorEmail: "",
    content: "",
  });

  const addCommentMutation = trpc.content.comments.add.useMutation({
    onSuccess: () => {
      toast.success(t("blog.commentPending"));
      setCommentForm({ authorName: "", authorEmail: "", content: "" });
    },
    onError: () => {
      toast.error(t("common.error"));
    },
  });

  const handleCommentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCommentForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!article?.id) return;

    await addCommentMutation.mutateAsync({
      articleId: article.id,
      ...commentForm,
    });
  };

  if (articleLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container py-12">
        <Link href="/blog">
          <a className="text-primary hover:text-primary-dark font-semibold inline-flex items-center gap-2 mb-8">
            <ArrowLeft size={16} />
            {t("common.back")}
          </a>
        </Link>
        <p className="text-gray-600 text-lg">{t("common.noResults")}</p>
      </div>
    );
  }

  return (
    <div dir={dir}>
      {/* Back Button */}
      <div className="bg-gray-50 py-4">
        <div className="container">
          <Link href="/blog">
            <a className="text-primary hover:text-primary-dark font-semibold inline-flex items-center gap-2">
              <ArrowLeft size={16} />
              {t("common.back")}
            </a>
          </Link>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-12 md:py-16">
        <div className="container max-w-3xl">
          {/* Header */}
          <header className="mb-8">
            {article.featuredImageUrl && (
              <img
                src={article.featuredImageUrl}
                alt={article.titleEn}
                className="w-full h-96 object-cover rounded-lg mb-8"
              />
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {language === "ar" ? article.titleAr : article.titleEn}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
              <span>
                {new Date(article.publishedAt!).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
              </span>
              {(language === "ar" ? article.categoryAr : article.categoryEn) && (
                <span className="px-3 py-1 bg-primary text-white rounded-full text-xs">
                  {language === "ar" ? article.categoryAr : article.categoryEn}
                </span>
              )}
              <span>{article.viewCount} views</span>
            </div>
          </header>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none mb-12">
            <Streamdown>
              {language === "ar" ? article.contentAr : article.contentEn}
            </Streamdown>
          </div>

          {/* Comments Section */}
          <div className="border-t pt-12">
            <h2 className="text-2xl font-bold mb-8">{t("blog.comments")}</h2>

            {/* Existing Comments */}
            <div className="mb-12">
              {commentsLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="animate-spin text-primary" size={32} />
                </div>
              ) : comments && comments.length > 0 ? (
                <div className="space-y-6">
                  {comments.map((comment) => (
                    <Card key={comment.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{comment.authorName}</CardTitle>
                            <p className="text-sm text-gray-600">
                              {new Date(comment.createdAt).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">{comment.content}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">{t("common.noResults")}</p>
              )}
            </div>

            {/* Add Comment Form */}
            <Card>
              <CardHeader>
                <CardTitle>{t("blog.addComment")}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCommentSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("blog.commentAuthor")} *
                      </label>
                      <input
                        type="text"
                        name="authorName"
                        value={commentForm.authorName}
                        onChange={handleCommentChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder={t("blog.commentAuthor")}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("blog.commentEmail")} *
                      </label>
                      <input
                        type="email"
                        name="authorEmail"
                        value={commentForm.authorEmail}
                        onChange={handleCommentChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder={t("blog.commentEmail")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("blog.commentContent")} *
                    </label>
                    <textarea
                      name="content"
                      value={commentForm.content}
                      onChange={handleCommentChange}
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder={t("blog.commentContent")}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={addCommentMutation.isPending}
                    className="w-full"
                  >
                    {addCommentMutation.isPending ? (
                      <>
                        <Loader2 className="animate-spin mr-2" size={16} />
                        {t("common.loading")}
                      </>
                    ) : (
                      t("blog.submitComment")
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </article>
    </div>
  );
}
