import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  defaultAbout,
  defaultContact,
  defaultGallery,
  defaultHero,
  defaultPlans,
  defaultServices,
  defaultTestimonials,
  defaultTrainers,
} from "../data/defaults";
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
import { useActor } from "./useActor";

function parseOrDefault<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useContentQuery<T>(key: string, fallback: T) {
  const { actor, isFetching } = useActor();
  return useQuery<T>({
    queryKey: ["content", key],
    queryFn: async () => {
      if (!actor) return fallback;
      const raw = await actor.getPersistentValue(key);
      return parseOrDefault<T>(raw, fallback);
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useHeroContent() {
  return useContentQuery<HeroContent>("hero", defaultHero);
}
export function useAboutContent() {
  return useContentQuery<AboutContent>("about", defaultAbout);
}
export function useServicesContent() {
  return useContentQuery<ServicesContent>("services", defaultServices);
}
export function usePlansContent() {
  return useContentQuery<PlansContent>("plans", defaultPlans);
}
export function useTrainersContent() {
  return useContentQuery<TrainersContent>("trainers", defaultTrainers);
}
export function useGalleryContent() {
  return useContentQuery<GalleryContent>("gallery", defaultGallery);
}
export function useTestimonialsContent() {
  return useContentQuery<TestimonialsContent>(
    "testimonials",
    defaultTestimonials,
  );
}
export function useContactContent() {
  return useContentQuery<ContactContent>("contact", defaultContact);
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateContent(key: string) {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (value: unknown) => {
      if (!actor) throw new Error("Not connected");
      await actor.updatePersistentValue(key, JSON.stringify(value));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["content", key] });
    },
  });
}
