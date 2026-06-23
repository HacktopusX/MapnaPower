"use client";

import { toast } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

import type { NewsArticleRow } from "@/lib/getNewsDashboardData";
import { MAX_BREAKING_NEWS_ON_TOAST } from "@/lib/breakingNewsLimit";
import { VisitsTrendArrow } from "@/components/visits/VisitsTrendArrow";

type NewsArticleTableProps = {
  articles: NewsArticleRow[];
  activeCount: number;
  adminRoute: string;
  webUrl: string;
};

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2.5 7.25L5.75 10.5L11.5 3.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatVisits(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return value.toLocaleString();
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function NewsArticleTable({
  articles,
  activeCount: initialActiveCount,
  adminRoute,
  webUrl,
}: NewsArticleTableProps) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [rows, setRows] = useState(articles);
  const [activeCount, setActiveCount] = useState(initialActiveCount);

  const toggleDock = useCallback(
    async (article: NewsArticleRow) => {
      if (article.status !== "published" && !article.breakingNewsOnToast) {
        toast.error("Only published articles can appear on the homepage dock.");
        return;
      }

      const next = !article.breakingNewsOnToast;

      if (next && activeCount >= MAX_BREAKING_NEWS_ON_TOAST) {
        toast.error(
          `Maximum ${MAX_BREAKING_NEWS_ON_TOAST} homepage items. Turn off another article first.`,
        );
        return;
      }

      setPendingId(article.id);

      try {
        const res = await fetch(`/api/news/${article.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ breakingNewsOnToast: next }),
        });

        const body = (await res.json().catch(() => null)) as {
          message?: string;
          errors?: { message?: string }[];
        } | null;

        if (!res.ok) {
          const message =
            body?.errors?.[0]?.message ?? body?.message ?? "Could not update homepage dock.";
          throw new Error(message);
        }

        setRows((current) =>
          current.map((row) =>
            row.id === article.id ? { ...row, breakingNewsOnToast: next } : row,
          ),
        );
        setActiveCount((count) => count + (next ? 1 : -1));
        toast.success(next ? "Added to homepage dock" : "Removed from homepage dock");

        startTransition(() => {
          router.refresh();
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Update failed.";
        toast.error(message);
      } finally {
        setPendingId(null);
      }
    },
    [activeCount, router],
  );

  const editHref = (id: string) =>
    formatAdminURL({ adminRoute, path: `/collections/news/${id}` });

  return (
    <div className="mapna-news__table-wrap">
      <table className="mapna-news__table">
        <thead>
          <tr>
            <th scope="col" className="mapna-news__th mapna-news__th--check">
              On dock
            </th>
            <th scope="col" className="mapna-news__th">
              Title
            </th>
            <th scope="col" className="mapna-news__th">
              Category
            </th>
            <th scope="col" className="mapna-news__th">
              Status
            </th>
            <th scope="col" className="mapna-news__th">
              Published
            </th>
            <th scope="col" className="mapna-news__th mapna-news__th--numeric">
              Visits (24h)
            </th>
            <th scope="col" className="mapna-news__th">
              Dock tag
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((article) => {
            const isOn = article.breakingNewsOnToast;
            const isPending = pendingId === article.id;
            const canEnable =
              article.status === "published" &&
              (isOn || activeCount < MAX_BREAKING_NEWS_ON_TOAST);

            return (
              <tr
                key={article.id}
                className={`mapna-news__row${isOn ? " mapna-news__row--active" : ""}`}
              >
                <td className="mapna-news__td mapna-news__td--check">
                  <button
                    type="button"
                    className={`mapna-news__check${isOn ? " mapna-news__check--on" : ""}`}
                    onClick={() => toggleDock(article)}
                    disabled={isPending || (!isOn && !canEnable)}
                    aria-pressed={isOn}
                    aria-label={
                      isOn
                        ? `Remove “${article.title}” from homepage dock`
                        : `Show “${article.title}” on homepage dock`
                    }
                    title={
                      article.status !== "published"
                        ? "Publish this article first"
                        : !isOn && activeCount >= MAX_BREAKING_NEWS_ON_TOAST
                          ? `Maximum ${MAX_BREAKING_NEWS_ON_TOAST} items`
                          : undefined
                    }
                  >
                    {isOn ? <CheckIcon /> : null}
                  </button>
                </td>
                <td className="mapna-news__td">
                  <Link href={editHref(article.id)} className="mapna-news__title-link">
                    {article.title}
                  </Link>
                  {isOn && article.status === "published" ? (
                    <a
                      href={`${webUrl.replace(/\/$/, "")}/`}
                      className="mapna-news__preview-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Preview on homepage ↗
                    </a>
                  ) : null}
                </td>
                <td className="mapna-news__td">{article.category}</td>
                <td className="mapna-news__td">
                  <span
                    className={`mapna-news__status mapna-news__status--${article.status}`}
                  >
                    {article.status}
                  </span>
                </td>
                <td className="mapna-news__td">{formatDate(article.publishedAt)}</td>
                <td className="mapna-news__td mapna-news__td--numeric">
                  {article.visitsPast24Hours === null ? (
                    "—"
                  ) : (
                    <span className="mapna-news__visits">
                      {formatVisits(article.visitsPast24Hours)}
                      <VisitsTrendArrow
                        trend={article.visitsTrend}
                        previous={article.visitsPrevious24Hours}
                      />
                    </span>
                  )}
                </td>
                <td className="mapna-news__td">
                  {isOn ? article.toastTag?.trim() || "Breaking News" : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
