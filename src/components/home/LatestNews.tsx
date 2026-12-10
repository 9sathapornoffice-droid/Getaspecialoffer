"use client";

import * as React from "react";
import { Calendar, ChevronDown, ChevronUp } from "lucide-react";
import {
  Badge,
  ButtonLink,
  Container,
  MotionReveal,
  SectionHeader,
} from "@/components/ui";
import { newsData } from "@/lib/data";
import { formatThaiDate } from "./formatThaiDate";

export function LatestNews() {
  const latestArticles = newsData.slice(0, 3);
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const toggleArticle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="บทความและข่าวกิจกรรม อีซูซุ ตั้งเซียฮวด"
      className="bg-surface-canvas py-16 lg:py-24 border-b border-line-subtle"
    >
      <Container>
        <SectionHeader
          title="บทความและข่าวกิจกรรม"
          description="สาระน่ารู้การเตรียมเอกสารไฟแนนซ์ การดูแลรักษารถดีเซล และกิจกรรมโชว์รูมจาก อีซูซุ ตั้งเซียฮวด"
          action={
            <ButtonLink href="/about" variant="secondary" size="md">
              เกี่ยวกับโชว์รูมของเรา
            </ButtonLink>
          }
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {latestArticles.map((article, idx) => {
            const isExpanded = expandedId === article.id;
            return (
              <MotionReveal key={article.id} delay={idx * 0.06}>
                <article className="rounded-2xl border border-line-subtle bg-surface-white shadow-card overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] bg-surface-muted overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="navy">{article.categoryLabelTh}</Badge>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <time dateTime={article.publishedAt}>
                          {formatThaiDate(article.publishedAt)}
                        </time>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-ink-primary leading-snug">
                        {article.title}
                      </h3>

                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {article.excerpt}
                      </p>

                      {isExpanded && article.content.length > 0 && (
                        <div className="pt-3 mt-3 border-t border-line-subtle space-y-2.5 text-sm text-ink-secondary leading-relaxed">
                          {article.content.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-line-subtle flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleArticle(article.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-hover transition-colors min-h-[36px]"
                      >
                        {isExpanded ? (
                          <>
                            ย่อบทความ
                            <ChevronUp className="w-4 h-4" strokeWidth={2} />
                          </>
                        ) : (
                          <>
                            อ่านเพิ่มเติม
                            <ChevronDown className="w-4 h-4" strokeWidth={2} />
                          </>
                        )}
                      </button>

                      {isExpanded && (
                        <ButtonLink href="/register?type=quote" variant="ghost" size="sm">
                          สอบถามเพิ่มเติม
                        </ButtonLink>
                      )}
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
