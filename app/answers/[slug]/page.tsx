import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerPage from "@/components/AnswerPage";
import { answerPages, getAnswerPage } from "@/content/answers";
import { pageMeta } from "@/lib/pageMeta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return answerPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getAnswerPage(slug);
  if (!page) return {};
  return pageMeta(page.path);
}

export default async function WorkerAnswerPage({ params }: Props) {
  const { slug } = await params;
  const page = getAnswerPage(slug);
  if (!page) notFound();
  return <AnswerPage page={page} />;
}
