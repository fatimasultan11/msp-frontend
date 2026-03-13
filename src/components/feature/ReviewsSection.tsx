"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star } from "@phosphor-icons/react";
import { getReviews } from "@/lib/api/landing-api";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";
import Link from "next/link";


export function ReviewsSection({ className }: { className?: string }) {
  const { t } = useTranslations();
  const [reviews, setReviews] = useState<Awaited<ReturnType<typeof getReviews>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    getReviews().then(setReviews).finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !reviews?.length) return null;

  return (
    <section 
      className={cn("mx-auto py-12", className)}
      style={{
        maxWidth: "1232px",
        paddingLeft: "16px",
        paddingRight: "16px",
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <h2 
            className="font-bold"
            style={{
              fontSize: "28px",
              color: "#1F2937",
            }}
          >
            {t("reviews.title")}
          </h2>
          <p 
            className="mt-1"
            style={{
              fontSize: "15px",
              color: "#6B7280",
            }}
          >
            {t("reviews.subtitle")}
          </p>
        </div>
        <Link
          href="/reviews"
          className="shrink-0 rounded-md border px-5 py-2.5 text-sm font-medium hover:bg-gray-50"
          style={{
            borderColor: "#D1D5DB",
            background: "#FFFFFF",
            color: "#374151",
          }}
        >
          {t("reviews.viewAll")}
        </Link>
      </div>
      <div className="flex gap-[20px]">
        {/* Column 1: Tall card with image (Chiraz Alkarim) */}
        {reviews[0] && (
          <article
            className="flex flex-col"
            style={{
              width: "390px",
              height: "542px",
              borderRadius: "20px",
              padding: "20px 24px 16px 24px",
              background: "#FFFFFF",
              boxShadow: "8px 8px 0px 0px rgba(197, 153, 112, 0.2)",
            }}
          >
            <p 
              className="line-clamp-2"
              style={{
                fontSize: "15px",
                lineHeight: "1.6",
                fontWeight: 400,
                color: "#6B7280",
              }}
            >
              &ldquo;{reviews[0].quote}&rdquo;
            </p>
            
            <a 
              href="#" 
              className="mt-3 inline-block"
              style={{ 
                fontSize: "15px",
                fontWeight: 600,
                color: "#111827",
              }}
            >
              {t("reviews.viewMore")}
            </a>
            
            <div className="mt-3 flex items-center gap-1" style={{ color: "#D4AF7A" }}>
              {Array.from({ length: reviews[0].rating }).map((_, i) => (
                <Star key={i} weight="fill" style={{ width: "22px", height: "22px" }} />
              ))}
            </div>
            
            <p 
              className="mt-3"
              style={{ 
                fontSize: "16px", 
                lineHeight: "1.4",
                fontWeight: 700,
                color: "#111827",
              }}
            >
              {reviews[0].author}
            </p>
            
            <p 
              className="mt-1"
              style={{ 
                fontSize: "14px", 
                color: "#9CA3AF",
                fontWeight: 400,
              }}
            >
              {reviews[0].location}
            </p>
            
            {reviews[0].source && (
              <div className="mt-2 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.64 9.20443C17.64 8.56625 17.5827 7.95262 17.4764 7.36353H9V10.8449H13.8436C13.635 11.9699 13.0009 12.9231 12.0477 13.5613V15.8194H14.9564C16.6582 14.2526 17.64 11.9453 17.64 9.20443Z" fill="#4285F4"/>
                  <path d="M8.99976 18C11.4298 18 13.467 17.1941 14.9561 15.8195L12.0475 13.5613C11.2416 14.1013 10.2107 14.4204 8.99976 14.4204C6.65567 14.4204 4.67158 12.8372 3.96385 10.71H0.957031V13.0418C2.43794 15.9831 5.48158 18 8.99976 18Z" fill="#34A853"/>
                  <path d="M3.96409 10.7098C3.78409 10.1698 3.68182 9.59301 3.68182 8.99983C3.68182 8.40665 3.78409 7.82983 3.96409 7.28983V4.95801H0.957273C0.347727 6.17301 0 7.54755 0 8.99983C0 10.4521 0.347727 11.8266 0.957273 13.0416L3.96409 10.7098Z" fill="#FBBC05"/>
                  <path d="M8.99976 3.57955C10.3211 3.57955 11.5075 4.03364 12.4402 4.92545L15.0216 2.34409C13.4629 0.891818 11.4257 0 8.99976 0C5.48158 0 2.43794 2.01682 0.957031 4.95818L3.96385 7.29C4.67158 5.16273 6.65567 3.57955 8.99976 3.57955Z" fill="#EA4335"/>
                </svg>
                <span 
                  style={{ 
                    fontSize: "13px", 
                    color: "#9CA3AF",
                    fontWeight: 400,
                  }}
                >
                  {reviews[0].source}
                </span>
              </div>
            )}
            
            {reviews[0].image && (
              <div 
                className="relative w-full overflow-hidden mt-auto" 
                style={{ 
                  height: "280px",
                  borderRadius: "16px",
                  marginTop: "20px",
                  background: "#F3F4F6",
                }}
              >
                <Image
                  src={reviews[0].image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="390px"
                />
              </div>
            )}
          </article>
        )}

        {/* Column 2: Two short cards stacked vertically (Bora Aliyev x2) */}
        <div className="flex flex-col gap-[20px]">
          {reviews[1] && (
            <article
              className="flex flex-col"
              style={{
                width: "390px",
                height: "262px",
                borderRadius: "20px",
                padding: "20px 24px 16px 24px",
                background: "#FFFFFF",
                boxShadow: "8px 8px 0px 0px rgba(197, 153, 112, 0.2)",
              }}
            >
              <p 
                className="line-clamp-2"
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                &ldquo;{reviews[1].quote}&rdquo;
              </p>
              
              <a 
                href="#" 
                className="mt-3 inline-block"
                style={{ 
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                {t("reviews.viewMore")}
              </a>
              
              <div className="mt-3 flex items-center gap-1" style={{ color: "#D4AF7A" }}>
                {Array.from({ length: reviews[1].rating }).map((_, i) => (
                  <Star key={i} weight="fill" style={{ width: "22px", height: "22px" }} />
                ))}
              </div>
              
              <p 
                className="mt-3"
                style={{ 
                  fontSize: "16px", 
                  lineHeight: "1.4",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {reviews[1].author}
              </p>
              
              <p 
                className="mt-1"
                style={{ 
                  fontSize: "14px", 
                  color: "#9CA3AF",
                  fontWeight: 400,
                }}
              >
                {reviews[1].location}
              </p>
              
              {reviews[1].source && (
                <div className="mt-2 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.64 9.20443C17.64 8.56625 17.5827 7.95262 17.4764 7.36353H9V10.8449H13.8436C13.635 11.9699 13.0009 12.9231 12.0477 13.5613V15.8194H14.9564C16.6582 14.2526 17.64 11.9453 17.64 9.20443Z" fill="#4285F4"/>
                    <path d="M8.99976 18C11.4298 18 13.467 17.1941 14.9561 15.8195L12.0475 13.5613C11.2416 14.1013 10.2107 14.4204 8.99976 14.4204C6.65567 14.4204 4.67158 12.8372 3.96385 10.71H0.957031V13.0418C2.43794 15.9831 5.48158 18 8.99976 18Z" fill="#34A853"/>
                    <path d="M3.96409 10.7098C3.78409 10.1698 3.68182 9.59301 3.68182 8.99983C3.68182 8.40665 3.78409 7.82983 3.96409 7.28983V4.95801H0.957273C0.347727 6.17301 0 7.54755 0 8.99983C0 10.4521 0.347727 11.8266 0.957273 13.0416L3.96409 10.7098Z" fill="#FBBC05"/>
                    <path d="M8.99976 3.57955C10.3211 3.57955 11.5075 4.03364 12.4402 4.92545L15.0216 2.34409C13.4629 0.891818 11.4257 0 8.99976 0C5.48158 0 2.43794 2.01682 0.957031 4.95818L3.96385 7.29C4.67158 5.16273 6.65567 3.57955 8.99976 3.57955Z" fill="#EA4335"/>
                  </svg>
                  <span 
                    style={{ 
                      fontSize: "13px", 
                      color: "#9CA3AF",
                      fontWeight: 400,
                    }}
                  >
                    {reviews[1].source}
                  </span>
                </div>
              )}
            </article>
          )}

          {reviews[3] && (
            <article
              className="flex flex-col"
              style={{
                width: "390px",
                height: "260px",
                borderRadius: "20px",
                padding: "20px 24px 16px 24px",
                background: "#FFFFFF",
                boxShadow: "8px 8px 0px 0px rgba(197, 153, 112, 0.2)",
              }}
            >
              <p 
                className="line-clamp-2"
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                &ldquo;{reviews[3].quote}&rdquo;
              </p>
              
              <a 
                href="#" 
                className="mt-3 inline-block"
                style={{ 
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                {t("reviews.viewMore")}
              </a>
              
              <div className="mt-3 flex items-center gap-1" style={{ color: "#D4AF7A" }}>
                {Array.from({ length: reviews[3].rating }).map((_, i) => (
                  <Star key={i} weight="fill" style={{ width: "22px", height: "22px" }} />
                ))}
              </div>
              
              <p 
                className="mt-3"
                style={{ 
                  fontSize: "16px", 
                  lineHeight: "1.4",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {reviews[3].author}
              </p>
              
              <p 
                className="mt-1"
                style={{ 
                  fontSize: "14px", 
                  color: "#9CA3AF",
                  fontWeight: 400,
                }}
              >
                {reviews[3].location}
              </p>
              
              {reviews[3].source && (
                <div className="mt-2 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.64 9.20443C17.64 8.56625 17.5827 7.95262 17.4764 7.36353H9V10.8449H13.8436C13.635 11.9699 13.0009 12.9231 12.0477 13.5613V15.8194H14.9564C16.6582 14.2526 17.64 11.9453 17.64 9.20443Z" fill="#4285F4"/>
                    <path d="M8.99976 18C11.4298 18 13.467 17.1941 14.9561 15.8195L12.0475 13.5613C11.2416 14.1013 10.2107 14.4204 8.99976 14.4204C6.65567 14.4204 4.67158 12.8372 3.96385 10.71H0.957031V13.0418C2.43794 15.9831 5.48158 18 8.99976 18Z" fill="#34A853"/>
                    <path d="M3.96409 10.7098C3.78409 10.1698 3.68182 9.59301 3.68182 8.99983C3.68182 8.40665 3.78409 7.82983 3.96409 7.28983V4.95801H0.957273C0.347727 6.17301 0 7.54755 0 8.99983C0 10.4521 0.347727 11.8266 0.957273 13.0416L3.96409 10.7098Z" fill="#FBBC05"/>
                    <path d="M8.99976 3.57955C10.3211 3.57955 11.5075 4.03364 12.4402 4.92545L15.0216 2.34409C13.4629 0.891818 11.4257 0 8.99976 0C5.48158 0 2.43794 2.01682 0.957031 4.95818L3.96385 7.29C4.67158 5.16273 6.65567 3.57955 8.99976 3.57955Z" fill="#EA4335"/>
                  </svg>
                  <span 
                    style={{ 
                      fontSize: "13px", 
                      color: "#9CA3AF",
                      fontWeight: 400,
                    }}
                  >
                    {reviews[3].source}
                  </span>
                </div>
              )}
            </article>
          )}
        </div>

        {/* Column 3: Tall card with image (Chiraz Alkarim) */}
        {reviews[2] && (
          <article
            className="flex flex-col"
            style={{
              width: "390px",
              height: "542px",
              borderRadius: "20px",
              padding: "20px 24px 16px 24px",
              background: "#FFFFFF",
              boxShadow: "8px 8px 0px 0px rgba(197, 153, 112, 0.2)",
            }}
          >
            <p 
              className="line-clamp-2"
              style={{
                fontSize: "15px",
                lineHeight: "1.6",
                fontWeight: 400,
                color: "#6B7280",
              }}
            >
              &ldquo;{reviews[2].quote}&rdquo;
            </p>
            
            <a 
              href="#" 
              className="mt-3 inline-block"
              style={{ 
                fontSize: "15px",
                fontWeight: 600,
                color: "#111827",
              }}
            >
              {t("reviews.viewMore")}
            </a>
            
            <div className="mt-3 flex items-center gap-1" style={{ color: "#D4AF7A" }}>
              {Array.from({ length: reviews[2].rating }).map((_, i) => (
                <Star key={i} weight="fill" style={{ width: "22px", height: "22px" }} />
              ))}
            </div>
            
            <p 
              className="mt-3"
              style={{ 
                fontSize: "16px", 
                lineHeight: "1.4",
                fontWeight: 700,
                color: "#111827",
              }}
            >
              {reviews[2].author}
            </p>
            
            <p 
              className="mt-1"
              style={{ 
                fontSize: "14px", 
                color: "#9CA3AF",
                fontWeight: 400,
              }}
            >
              {reviews[2].location}
            </p>
            
            {reviews[2].source && (
              <div className="mt-2 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.64 9.20443C17.64 8.56625 17.5827 7.95262 17.4764 7.36353H9V10.8449H13.8436C13.635 11.9699 13.0009 12.9231 12.0477 13.5613V15.8194H14.9564C16.6582 14.2526 17.64 11.9453 17.64 9.20443Z" fill="#4285F4"/>
                  <path d="M8.99976 18C11.4298 18 13.467 17.1941 14.9561 15.8195L12.0475 13.5613C11.2416 14.1013 10.2107 14.4204 8.99976 14.4204C6.65567 14.4204 4.67158 12.8372 3.96385 10.71H0.957031V13.0418C2.43794 15.9831 5.48158 18 8.99976 18Z" fill="#34A853"/>
                  <path d="M3.96409 10.7098C3.78409 10.1698 3.68182 9.59301 3.68182 8.99983C3.68182 8.40665 3.78409 7.82983 3.96409 7.28983V4.95801H0.957273C0.347727 6.17301 0 7.54755 0 8.99983C0 10.4521 0.347727 11.8266 0.957273 13.0416L3.96409 10.7098Z" fill="#FBBC05"/>
                  <path d="M8.99976 3.57955C10.3211 3.57955 11.5075 4.03364 12.4402 4.92545L15.0216 2.34409C13.4629 0.891818 11.4257 0 8.99976 0C5.48158 0 2.43794 2.01682 0.957031 4.95818L3.96385 7.29C4.67158 5.16273 6.65567 3.57955 8.99976 3.57955Z" fill="#EA4335"/>
                </svg>
                <span 
                  style={{ 
                    fontSize: "13px", 
                    color: "#9CA3AF",
                    fontWeight: 400,
                  }}
                >
                  {reviews[2].source}
                </span>
              </div>
            )}
            
            {reviews[2].image && (
              <div 
                className="relative w-full overflow-hidden mt-auto" 
                style={{ 
                  height: "280px",
                  borderRadius: "16px",
                  marginTop: "20px",
                  background: "#F3F4F6",
                }}
              >
                  <Image
                  src={reviews[2].image}
                    alt=""
                    fill
                    className="object-cover"
                  sizes="390px"
                  />
                </div>
              )}
            </article>
        )}
      </div>
    </section>
  );
}
