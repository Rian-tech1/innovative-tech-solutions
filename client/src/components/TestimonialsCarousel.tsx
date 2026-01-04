import React, { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Testimonial {
  id: number;
  clientNameAr: string;
  clientNameEn: string;
  companyAr: string | null;
  companyEn: string | null;
  contentAr: string;
  contentEn: string;
  rating: number | null;
  photoUrl?: string | null;
  approved: boolean | null;
  [key: string]: any;
}

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({
  testimonials,
  autoPlay = true,
  autoPlayInterval = 5000,
}) => {
  const { language, dir } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, testimonials.length]);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="w-full" dir={dir}>
      <div className="relative">
        <Card className="border-0 shadow-lg">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Photo */}
              {currentTestimonial.photoUrl && (
                <div className="flex-shrink-0">
                  <img
                    src={currentTestimonial.photoUrl}
                    alt={language === "ar" ? currentTestimonial.clientNameAr : currentTestimonial.clientNameEn}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-primary"
                  />
                </div>
              )}

              {/* Content */}
              <div className="flex-1">
                {/* Rating */}
                {currentTestimonial.rating && (
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={i < (currentTestimonial.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                )}

                {/* Testimonial Text */}
                <p className="text-gray-700 text-lg mb-4 leading-relaxed italic">
                  "{language === "ar" ? currentTestimonial.contentAr : currentTestimonial.contentEn}"
                </p>

                {/* Client Info */}
                <div>
                  <p className="font-semibold text-gray-900">
                    {language === "ar" ? currentTestimonial.clientNameAr : currentTestimonial.clientNameEn}
                  </p>
                  <p className="text-sm text-gray-600">
                    {language === "ar" ? currentTestimonial.companyAr : currentTestimonial.companyEn}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        {testimonials.length > 1 && (
          <div className="flex justify-center gap-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full"
            >
              <ChevronLeft size={20} />
            </Button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-primary w-8" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
