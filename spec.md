# Gym Business Website

## Current State
New project. Only scaffold files exist (empty Motoko actor, no frontend code).

## Requested Changes (Diff)

### Add
- Full public-facing gym website with dark theme (black, red, white)
- Hero section with headline, background visuals, CTA buttons
- About section with mission/vision and highlights
- Services section: Weight Training, Cardio Training, Personal Training, Diet & Nutrition Plans, Group Classes
- Membership Plans: Basic / Standard / Premium pricing cards
- Trainers section with profile cards (image, name, specialty)
- Gallery section with gym/workout/transformation images
- Testimonials with star ratings
- Contact section: form (name, email, message), phone, location, Google Maps embed
- Footer with social media links and quick nav links
- Admin/Management Panel (login-protected) for editing all content: hero text, about, services, pricing, trainer profiles, gallery photos, testimonials, contact info
- Smooth scrolling, entrance animations (Intersection Observer)
- Fully responsive layout

### Modify
- Backend actor: replace empty scaffold with full content management API

### Remove
- Nothing

## Implementation Plan
1. Select `authorization` and `blob-storage` Caffeine components
2. Generate Motoko backend with data models for: SiteContent (hero, about, contact), Services[], MembershipPlans[], Trainers[], GalleryImages[], Testimonials[]
3. Backend exposes public read queries and admin-only update calls
4. Frontend: public website with all 9 sections + smooth scroll + animations
5. Frontend: Admin panel (route /admin) protected by authorization, allowing CRUD on all content sections and blob upload for images
6. Wire blob-storage for trainer profile images and gallery photos
