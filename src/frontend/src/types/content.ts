export interface HeroContent {
  headline: string;
  subtext: string;
  ctaPrimary: string;
  ctaSecondary: string;
  imageUrl?: string;
}

export interface AboutContent {
  heading: string;
  description: string;
  mission: string;
  vision: string;
  stats: { label: string; value: string }[];
  imageUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ServicesContent {
  heading: string;
  subheading: string;
  items: ServiceItem[];
}

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface PlanItem {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
}

export interface PlansContent {
  heading: string;
  subheading: string;
  items: PlanItem[];
}

export interface TrainerItem {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
}

export interface TrainersContent {
  heading: string;
  subheading: string;
  items: TrainerItem[];
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface GalleryContent {
  heading: string;
  subheading: string;
  items: GalleryItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  review: string;
  rating: number;
  avatarUrl?: string;
  result?: string;
}

export interface TestimonialsContent {
  heading: string;
  subheading: string;
  items: TestimonialItem[];
}

export interface ContactContent {
  heading: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  mapEmbedUrl?: string;
}
