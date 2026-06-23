"use client";

import { toast } from "@payloadcms/ui";
import { formatAdminURL } from "payload/shared";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

import type { PublicationRow } from "@/lib/getPublicationsDashboardData";

type PublicationsTableProps = {
  publications: PublicationRow[];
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

export function PublicationsTable({ publications, adminRoute, webUrl }: PublicationsTableProps) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [rows, setRows] = useState(publications);

  const toggleFeatured = useCallback(
    async (publication: PublicationRow) => {
      if (publication.status !== "published" && !publication.featured) {
        toast.error("Only published publications can be featured on the listing page.");
        return;
      }

      const next = !publication.featured;
      setPendingId(publication.id);

      try {
        const res = await fetch(`/api/publications/${publication.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ featured: next }),
        });

        const body = (await res.json().catch(() => null)) as {
          message?: string;
          errors?: { message?: string }[];
        } | null;

        if (!res.ok) {
          const message =
            body?.errors?.[0]?.message ?? body?.message ?? "Could not update featured status.";
          throw new Error(message);
        }

        setRows((current) =>
          current.map((row) => ({
            ...row,
            featured: row.id === publication.id ? next : next ? false : row.featured,
          })),
        );
        toast.success(next ? "Set as featured publication" : "Removed from featured slot");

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
    [router],
  );

  const editHref = (id: string) =>
    formatAdminURL({ adminRoute, path: `/collections/publications/${id}` });

  return (
    <div className="mapna-news__table-wrap">
      <table className="mapna-news__table">
        <thead>
          <tr>
            <th scope="col" className="mapna-news__th mapna-news__th--check">
              Featured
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
            <th scope="col" className="mapna-news__th">
              Author
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((publication) => {
            const isFeatured = publication.featured;
            const isPending = pendingId === publication.id;
            const canEnable = publication.status === "published";

            return (
              <tr
                key={publication.id}
                className={`mapna-news__row${isFeatured ? " mapna-news__row--active" : ""}`}
              >
                <td className="mapna-news__td mapna-news__td--check">
                  <button
                    type="button"
                    className={`mapna-news__check${isFeatured ? " mapna-news__check--on" : ""}`}
                    onClick={() => toggleFeatured(publication)}
                    disabled={isPending || (!isFeatured && !canEnable)}
                    aria-pressed={isFeatured}
                    aria-label={
                      isFeatured
                        ? `Remove “${publication.title}” from featured slot`
                        : `Feature “${publication.title}” on the listing page`
                    }
                    title={
                      publication.status !== "published" ? "Publish this publication first" : undefined
                    }
                  >
                    {isFeatured ? <CheckIcon /> : null}
                  </button>
                </td>
                <td className="mapna-news__td">
                  <Link href={editHref(publication.id)} className="mapna-news__title-link">
                    {publication.title}
                  </Link>
                  {isFeatured && publication.status === "published" ? (
                    <a
                      href={`${webUrl.replace(/\/$/, "")}/media/publications`}
                      className="mapna-news__preview-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View listing page ↗
                    </a>
                  ) : null}
                </td>
                <td className="mapna-news__td">{publication.categoryLabel}</td>
                <td className="mapna-news__td">
                  <span
                    className={`mapna-news__status mapna-news__status--${publication.status}`}
                  >
                    {publication.status}
                  </span>
                </td>
                <td className="mapna-news__td">{formatDate(publication.publishedAt)}</td>
                <td className="mapna-news__td">{publication.authorName?.trim() || "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
