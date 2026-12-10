export interface SocialLinks {
  lineUrl: string;
  lineId: string;
  facebookUrl: string;
  youtubeUrl?: string;
  tiktokUrl?: string;
  instagramUrl?: string;
}

export interface CompanyInfo {
  brandNameTh: string;
  brandNameEn: string;
  legalNameTh: string;
  legalNameEn: string;
  taglineTh: string;
  shortDescriptionTh: string;
  authorizedDealerText: string;
  priceDisclaimerText: string;
  foundedYear: number;
  yearsExperience: number;
  hotline: string;
  hotlineHref: string;
  email: string;
  websiteUrl: string;
  logoPath?: string;
  logoWhitePath?: string;
  heroImagePath?: string;
  social: SocialLinks;
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  storyParagraphs: string[];
  values: {
    title: string;
    description: string;
  }[];
}

export interface BranchHours {
  /** 24-hour format HH:mm in Asia/Bangkok */
  open: string;
  /** 24-hour format HH:mm in Asia/Bangkok */
  close: string;
  /** Days open: 0 = Sunday ... 6 = Saturday */
  daysOpen: number[];
  /** Human-readable Thai display string */
  displayTh: string;
}

export interface Branch {
  id: string;
  slug: string;
  nameTh: string;
  shortNameTh: string;
  isHeadquarters?: boolean;
  addressTh: string;
  district: string;
  province: string;
  postalCode: string;
  phone: string;
  phoneHref: string;
  servicePhone?: string;
  lineUrl: string;
  googleMapsUrl: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  salesHours: BranchHours;
  serviceHours: BranchHours;
  services: string[];
  image?: string;
}

export type VehicleCategory =
  | "pickup-4door"
  | "pickup-2door"
  | "pickup-single"
  | "pickup-4x4"
  | "ppv"
  | "commercial";

export interface VehicleTrim {
  id: string;
  name: string;
  engine: string;
  transmission: string;
  drivetrain: string;
  price: number;
  isPopular?: boolean;
  highlights?: string[];
}

export interface VehicleColor {
  nameTh: string;
  nameEn: string;
  hex: string;
  extraPrice?: number;
}

export interface VehicleModel {
  id: string;
  slug: string;
  name: string;
  nameTh: string;
  category: VehicleCategory;
  categoryLabelTh: string;
  taglineTh: string;
  descriptionTh: string;
  startingPrice: number;
  monthlyEstimate: number;
  featured?: boolean;
  badge?: string;
  image: string;
  gallery?: string[];
  brochureUrl?: string;
  specs: {
    engine: string;
    maxPower: string;
    maxTorque: string;
    transmission: string;
    fuelType: string;
    warranty: string;
  };
  keyFeatures: string[];
  colors: VehicleColor[];
  trims: VehicleTrim[];
}

export interface Promotion {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "pickup" | "ppv" | "commercial" | "service" | "general";
  categoryLabelTh: string;
  highlightValue: string;
  highlightLabel: string;
  description: string;
  conditions: string[];
  validFrom: string;
  validUntil: string;
  featured?: boolean;
  image: string;
  applicableModelSlugs?: string[];
  ctaLabel: string;
}

export interface TeamMember {
  id: string;
  nameTh: string;
  nicknameTh: string;
  roleTh: string;
  branchId: string;
  branchNameTh: string;
  experienceYears: number;
  phone: string;
  phoneHref: string;
  lineId: string;
  lineUrl: string;
  specialtyTh: string;
  photo: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  occupation?: string;
  modelPurchased: string;
  branchNameTh: string;
  rating: number;
  quote: string;
  deliveryDate: string;
  photo: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "activity" | "promotion" | "tips" | "news";
  categoryLabelTh: string;
  publishedAt: string;
  image: string;
  content: string[];
}

export type CollectionKey =
  | "company"
  | "branches"
  | "models"
  | "promotions"
  | "team"
  | "reviews"
  | "news";

export type SubmissionStatus = "new" | "contacted" | "completed" | "cancelled";

export interface LeadSubmission {
  id: string;
  referenceNo: string;
  requestType: "test-drive" | "quote";
  requestTypeLabel: string;
  fullName: string;
  phone: string;
  model: string;
  trim?: string;
  branchId: string;
  branchName: string;
  preferredDate?: string;
  preferredTime?: string;
  note?: string;
  pdpaConsentAt: string;
  submittedAt: string;
  status: SubmissionStatus;
  adminNote?: string;
  updatedAt?: string;
}

export interface ServiceBookingSubmission {
  id: string;
  referenceNo: string;
  fullName: string;
  phone: string;
  branchId: string;
  branchName: string;
  serviceType: string;
  vehicleModel?: string;
  licensePlate: string;
  mileageKm?: string;
  preferredDate: string;
  preferredTime: string;
  note?: string;
  pdpaConsentAt: string;
  submittedAt: string;
  status: SubmissionStatus;
  adminNote?: string;
  updatedAt?: string;
}

export interface SubmissionsStore {
  leads: LeadSubmission[];
  serviceBookings: ServiceBookingSubmission[];
}
