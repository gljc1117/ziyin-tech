import OrganizationalGovernancePaper from "@/components/content/OrganizationalGovernancePaper";
import { ORGANIZATIONAL_GOVERNANCE_ARTICLES } from "@/lib/organizational-governance-research";
import GrasslandAdditionalResearchPaper from "@/components/content/GrasslandAdditionalResearchPaper";
import { getGrasslandResearchArticle } from "@/lib/grassland-additional-research";
import ResearchPaperBody from "@/components/content/ResearchPaperBody";
import { RESEARCH_PAPERS_05_06 } from "@/lib/research-papers-05-06";
import GrasslandResearchPaper, { getGrasslandPaper } from "@/components/content/GrasslandResearchPaper";
import DelegationResearchPaper from "@/components/content/DelegationResearchPaper";
import { DELEGATION_RESEARCH } from "@/lib/delegation-research";
import DevelopmentValidationPaper from "@/components/content/DevelopmentValidationPaper";
import { DEVELOPMENT_VALIDATION } from "@/lib/development-validation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedNews } from "@/lib/published-news";
import NewsContent from "@/components/news/NewsContent";
import { getNewsArticle } from "@/lib/company-news";
import { SPECIALTY_AI_CLOSED_LOOP } from "@/lib/specialty-ai-closed-loop";
import EditorialArticleBody from "@/components/content/EditorialArticleBody";
import { newsDateLabel } from "@/lib/news-types";
import ArticleComments from "@/components/comments/ArticleComments";
import { allowsComments } from "@/lib/article-comments";
export const dynamic = "force-dynamic";

// Only the reviewed static edition may serve this address. Never fall back
// to the legacy source or its preview metadata if the edition is withdrawn.
const staticEdition = "right-lower-limb-complex-fracture-3d-20261230";


const categoryColor: Record<string, string> = {
  学术观点: "bg-sky-500/20 text-blue-800",
  公司动态: "bg-cyan-500/20 text-cyan-800",
  技术进展: "bg-purple-500/20 text-purple-800",
  合作动态: "bg-emerald-500/20 text-emerald-800",
  学术动态: "bg-amber-500/20 text-amber-800",
  视频科普: "bg-cyan-500/20 text-cyan-800",
};

function getEditorialNewsArticle(id: string) {
  return id === SPECIALTY_AI_CLOSED_LOOP.id ? SPECIALTY_AI_CLOSED_LOOP : getNewsArticle(id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  if (id === staticEdition) return { robots: { index: false, follow: false } };
  const data = (await getPublishedNews()).find((item) => item.id === id);
  if (!data) return { title: "新闻详情", robots: { index: false, follow: false } };

  const metadata = pageMetadata(data.title, data.summary ?? "子殷科技新闻动态", "/news/" + id);
  const editorial = getEditorialNewsArticle(id);
  const research = getGrasslandResearchArticle(id);
  if (research) return {
    ...metadata,
    authors: research.authors.map(name => ({ name })),
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: research.sourcePublishedAt ?? undefined,
      authors: research.authors,
    },
  };
  if (!editorial) return metadata;
  return { ...metadata, openGraph: { ...metadata.openGraph, images: [{ url: editorial.cover.url, alt: editorial.cover.alt, width: editorial.cover.width, height: editorial.cover.height }] }, ...(editorial.status === "candidate" ? { robots: { index: false, follow: false } } : {}) };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === staticEdition) notFound();
  const news = (await getPublishedNews()).find((item) => item.id === id);
  if (!news) notFound();

  const date = newsDateLabel(news);
  const editorial = getEditorialNewsArticle(id);
  const organizationalPaper = ORGANIZATIONAL_GOVERNANCE_ARTICLES.find(article => article.id === id);
  const grasslandPaper = getGrasslandPaper(id);
  const research = getGrasslandResearchArticle(id);

  const body = news.content || news.summary;

  return (
    <main className="min-h-screen bg-white pt-24 pb-16">
      <article className="mx-auto max-w-3xl px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              categoryColor[news.category] ?? "bg-white/10 text-slate-600"
            }`}
          >
            {news.category}
          </span>
          <span className="text-xs text-slate-500">{date}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold leading-snug text-slate-900" style={id === "recursive-self-improvement-medical-ai-20260915" || id === "calcai-surface-semantics-joint-reduction-20261111" ? { textWrap: "balance" } : undefined}>
          {news.title}
        </h1>
        {!editorial && news.byline && <p className="mt-4 text-sm text-slate-500">作者：{news.byline}</p>}

        {organizationalPaper ? <OrganizationalGovernancePaper article={organizationalPaper} /> : research ? <GrasslandAdditionalResearchPaper article={research} /> : grasslandPaper ? <GrasslandResearchPaper paper={grasslandPaper} /> : RESEARCH_PAPERS_05_06.some((paper) => paper.id === id) ? <ResearchPaperBody articleId={id} /> : id === DELEGATION_RESEARCH.id ? <DelegationResearchPaper /> : id === DEVELOPMENT_VALIDATION.id ? <DevelopmentValidationPaper /> : editorial ? <EditorialArticleBody article={editorial} /> : body && <NewsContent content={body} />}

        {allowsComments(news) && <ArticleComments key={id} articleId={id} />}

        <div className="mt-12">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200 hover:text-slate-900"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
                clipRule="evenodd"
              />
            </svg>
            返回新闻列表
          </Link>
        </div>
      </article>
    </main>
  );
}
