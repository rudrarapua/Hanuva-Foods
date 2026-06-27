export interface ProductSpec {
  name: string;
  subType: string;
  moisture: string;
  sizeOrLength: string;
  brokenRatio?: string;
  purityOrPolarization?: string;
  packagingOptions: string[];
}

export interface Commodity {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  image: string;
  specs: ProductSpec[];
  quoteUnit: string; // e.g. "Metric Tons"
  defaultWeightPerBagKg: number; // e.g. 25
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  stars: number;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  content: string;
}

export interface SourcingStep {
  id: string;
  number: string;
  title: string;
  description: string;
  bgClass: string;
}

export interface CalculatorItem {
  commodityId: string;
  subTypeName: string;
  weightTons: number;
}
