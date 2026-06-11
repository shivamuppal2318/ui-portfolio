import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { servicePageMap, servicePages } from "@/content/servicePages";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return servicePages.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePageMap[slug];

  if (!service) {
    return {
      title: "Service Not Found | ANIT AGENCY",
    };
  }

  return {
    title: `${service.navLabel} | ANIT AGENCY`,
    description: service.heroSummary,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicePageMap[slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage service={service} />;
}
