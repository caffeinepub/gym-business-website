import type {
  AboutContent,
  ContactContent,
  GalleryContent,
  HeroContent,
  PlansContent,
  ServicesContent,
  TestimonialsContent,
  TrainersContent,
} from "../types/content";

export const defaultHero: HeroContent = {
  headline: "TRANSFORM YOUR BODY,\nTRANSFORM YOUR LIFE",
  subtext:
    "Push your limits. Break your barriers. Join Siidhu Fitness and unleash the athlete within. World-class equipment, elite trainers, zero excuses.",
  ctaPrimary: "Join Now",
  ctaSecondary: "Get Started",
  imageUrl: "/assets/generated/hero-athlete.dim_800x900.jpg",
};

export const defaultAbout: AboutContent = {
  heading: "ABOUT US",
  description:
    "Siidhu Fitness was founded in 2014 with one mission: to provide an elite training environment for athletes and fitness enthusiasts of all levels. We believe in the transformative power of fitness — not just for the body, but for the mind and spirit.",
  mission:
    "To empower every member to reach their peak physical and mental performance through world-class facilities and expert coaching.",
  vision:
    "To be the most respected fitness community in the region, known for transforming lives one rep at a time.",
  stats: [
    { label: "Years of Excellence", value: "10+" },
    { label: "Expert Trainers", value: "50+" },
    { label: "Members Strong", value: "1000+" },
    { label: "Classes Weekly", value: "200+" },
  ],
  imageUrl: "/assets/generated/gym-weights.dim_600x400.jpg",
};

export const defaultServices: ServicesContent = {
  heading: "OUR SERVICES",
  subheading: "Everything you need to reach peak performance",
  items: [
    {
      id: "s1",
      title: "Weight Training",
      description:
        "Build raw strength and muscle mass with our state-of-the-art free weights area and machines. Certified coaches guide your form and progression.",
      icon: "Dumbbell",
    },
    {
      id: "s2",
      title: "Cardio Training",
      description:
        "Boost endurance and burn fat with our premium cardio equipment including treadmills, rowing machines, and assault bikes.",
      icon: "Heart",
    },
    {
      id: "s3",
      title: "Personal Training",
      description:
        "Get a fully customized 1-on-1 training program designed specifically for your goals, schedule, and fitness level.",
      icon: "UserCheck",
    },
    {
      id: "s4",
      title: "Diet & Nutrition Plans",
      description:
        "Fuel your gains with expert-crafted nutrition plans from our certified dietitians. Meal planning, macros tracking, and supplement guidance.",
      icon: "Apple",
    },
    {
      id: "s5",
      title: "Group Classes",
      description:
        "Train with energy in our high-intensity group sessions including HIIT, CrossFit, Kickboxing, Spin, and Yoga. 200+ classes weekly.",
      icon: "Users",
    },
  ],
};

export const defaultPlans: PlansContent = {
  heading: "MEMBERSHIP PLANS",
  subheading:
    "Invest in your future self. Choose the plan that fits your journey.",
  items: [
    {
      id: "p1",
      name: "BASIC",
      price: 29,
      period: "/mo",
      features: [
        "Full Gym Access",
        "Locker Room Access",
        "2 Group Classes/Month",
        "Fitness Assessment",
      ],
      highlighted: false,
    },
    {
      id: "p2",
      name: "STANDARD",
      price: 59,
      period: "/mo",
      features: [
        "Full Gym Access",
        "Unlimited Group Classes",
        "1 Personal Training Session",
        "Nutrition Consultation",
        "Guest Pass (2x/month)",
      ],
      highlighted: true,
      badge: "MOST POPULAR",
    },
    {
      id: "p3",
      name: "PREMIUM",
      price: 99,
      period: "/mo",
      features: [
        "Full Gym Access",
        "Unlimited Group Classes",
        "4 Personal Training Sessions",
        "Custom Nutrition Plan",
        "Unlimited Guest Passes",
        "Priority Booking",
      ],
      highlighted: false,
    },
  ],
};

export const defaultTrainers: TrainersContent = {
  heading: "OUR TRAINERS",
  subheading: "World-class coaches dedicated to your success",
  items: [
    {
      id: "t1",
      name: "Marcus Steel",
      specialty: "Strength & Powerlifting",
      bio: "Former national powerlifting champion with 12 years of coaching experience. Specializes in raw strength development and competition prep.",
      imageUrl: "/assets/generated/trainer-marcus.dim_400x500.jpg",
    },
    {
      id: "t2",
      name: "Sarah Vance",
      specialty: "HIIT & Functional Fitness",
      bio: "CrossFit Level 3 coach and HIIT specialist. Known for high-energy sessions that push clients beyond their limits safely.",
      imageUrl: "/assets/generated/trainer-sarah.dim_400x500.jpg",
    },
    {
      id: "t3",
      name: "Derek Cruz",
      specialty: "Bodybuilding & Physique",
      bio: "IFBB professional bodybuilder and certified physique coach. Expert in hypertrophy training and contest preparation.",
      imageUrl: "/assets/generated/trainer-derek.dim_400x500.jpg",
    },
    {
      id: "t4",
      name: "Lisa Chen",
      specialty: "Nutrition & Yoga",
      bio: "Registered dietitian and certified yoga instructor. Combines mindful movement with science-based nutrition for holistic results.",
      imageUrl: "/assets/generated/trainer-lisa.dim_400x500.jpg",
    },
  ],
};

export const defaultGallery: GalleryContent = {
  heading: "GALLERY",
  subheading: "Inside Siidhu Fitness",
  items: [
    {
      id: "g1",
      imageUrl: "/assets/generated/gym-weights.dim_600x400.jpg",
      caption: "Weight Room",
    },
    {
      id: "g2",
      imageUrl: "/assets/generated/gym-cardio.dim_600x400.jpg",
      caption: "Cardio Zone",
    },
    {
      id: "g3",
      imageUrl: "/assets/generated/gym-pullup.dim_600x400.jpg",
      caption: "Functional Training",
    },
    {
      id: "g4",
      imageUrl: "/assets/generated/gym-group.dim_600x400.jpg",
      caption: "Group Classes",
    },
    {
      id: "g5",
      imageUrl: "/assets/generated/gym-training.dim_600x400.jpg",
      caption: "Personal Training",
    },
    {
      id: "g6",
      imageUrl: "/assets/generated/gym-transform.dim_600x400.jpg",
      caption: "Transformations",
    },
  ],
};

export const defaultTestimonials: TestimonialsContent = {
  heading: "WHAT MEMBERS SAY",
  subheading: "Real results. Real stories.",
  items: [
    {
      id: "tm1",
      name: "James Rodriguez",
      review:
        "Siidhu Fitness completely changed my life. In 6 months I lost 40lbs and gained more confidence than I ever thought possible. Marcus pushed me to limits I didn't know I had.",
      rating: 5,
      result: "Lost 40lbs in 6 months",
    },
    {
      id: "tm2",
      name: "Amanda Torres",
      review:
        "The trainers here are absolutely world-class. Sarah's HIIT classes are brutal in the best way possible. I've tried 5 gyms in this city and nothing comes close to Siidhu Fitness.",
      rating: 5,
      result: "Competed in her first triathlon",
    },
    {
      id: "tm3",
      name: "Kevin Park",
      review:
        "Worth every penny of the premium membership. The nutrition guidance from Lisa combined with Derek's physique program helped me prep for my first bodybuilding show.",
      rating: 5,
      result: "Placed 2nd in Regional Bodybuilding",
    },
  ],
};

export const defaultContact: ContactContent = {
  heading: "GET IN TOUCH",
  phone: "+1 (555) 867-5309",
  email: "info@ironforge.gym",
  address: "1247 Iron Street, Downtown Fitness District, NY 10001",
  hours: "Mon–Fri: 5am–11pm | Sat–Sun: 6am–10pm",
};
