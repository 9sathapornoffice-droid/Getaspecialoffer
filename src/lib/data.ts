import companyJson from "@/data/company.json";
import branchesJson from "@/data/branches.json";
import modelsJson from "@/data/models.json";
import promotionsJson from "@/data/promotions.json";
import teamJson from "@/data/team.json";
import reviewsJson from "@/data/reviews.json";
import newsJson from "@/data/news.json";

import type {
  Branch,
  CompanyInfo,
  CustomerReview,
  NewsArticle,
  Promotion,
  TeamMember,
  VehicleModel,
} from "@/types/dealer";

export const companyData: CompanyInfo = companyJson as CompanyInfo;
export const branchesData: Branch[] = branchesJson as Branch[];
export const modelsData: VehicleModel[] = modelsJson as VehicleModel[];
export const promotionsData: Promotion[] = promotionsJson as Promotion[];
export const teamData: TeamMember[] = teamJson as TeamMember[];
export const reviewsData: CustomerReview[] = reviewsJson as CustomerReview[];
export const newsData: NewsArticle[] = newsJson as NewsArticle[];

export function getModelBySlug(slug: string): VehicleModel | undefined {
  return modelsData.find((m) => m.slug === slug);
}

export function getBranchBySlug(slug: string): Branch | undefined {
  return branchesData.find((b) => b.slug === slug);
}

export function getPromotionBySlug(slug: string): Promotion | undefined {
  return promotionsData.find((p) => p.slug === slug);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsData.find((n) => n.slug === slug);
}
