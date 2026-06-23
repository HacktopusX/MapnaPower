import { FieldLabel } from "@payloadcms/ui";
import type { UIFieldServerComponent } from "payload";

import { VisitsTrendArrow } from "@/components/visits/VisitsTrendArrow";
import { getNewsArticleVisitsStats } from "@/lib/newsAnalytics";
import { formatUmamiNumber, isUmamiConfigured } from "@/lib/umami";

import "./news-visits-field.scss";

const NewsVisitsPast24HoursField: UIFieldServerComponent = async ({ data }) => {
  const slug = typeof data?.slug === "string" ? data.slug.trim() : "";

  return (
    <div className="news-visits-field">
      <FieldLabel label="Visits past 24 hours" />
      {!slug ? (
        <p className="news-visits-field__meta">Save the article with a slug to see visit stats.</p>
      ) : !isUmamiConfigured() ? (
        <p className="news-visits-field__meta">
          Configure Umami in <code>.env</code> to load visit stats.
        </p>
      ) : (
        <NewsVisitsPast24HoursValue slug={slug} />
      )}
    </div>
  );
};

async function NewsVisitsPast24HoursValue({ slug }: { slug: string }) {
  const stats = await getNewsArticleVisitsStats(slug);

  return (
    <>
      <p className="news-visits-field__value">
        {formatUmamiNumber(stats.visitsPast24Hours)}
        <VisitsTrendArrow trend={stats.trend} previous={stats.visitsPrevious24Hours} />
      </p>
      <p className="news-visits-field__meta">
        Public page views in the last 24 hours vs prior 24h (Umami)
      </p>
    </>
  );
}

export default NewsVisitsPast24HoursField;
