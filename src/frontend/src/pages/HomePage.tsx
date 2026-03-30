import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import MembershipPlans from "../components/MembershipPlans";
import Navbar from "../components/Navbar";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Trainers from "../components/Trainers";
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
import {
  useAboutContent,
  useContactContent,
  useGalleryContent,
  useHeroContent,
  usePlansContent,
  useServicesContent,
  useTestimonialsContent,
  useTrainersContent,
} from "../hooks/useQueries";

export default function HomePage() {
  const { data: hero } = useHeroContent();
  const { data: about } = useAboutContent();
  const { data: services } = useServicesContent();
  const { data: plans } = usePlansContent();
  const { data: trainers } = useTrainersContent();
  const { data: gallery } = useGalleryContent();
  const { data: testimonials } = useTestimonialsContent();
  const { data: contact } = useContactContent();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero content={hero ?? defaultHero} />
        <About content={about ?? defaultAbout} />
        <Services content={services ?? defaultServices} />
        <MembershipPlans content={plans ?? defaultPlans} />
        <Trainers content={trainers ?? defaultTrainers} />
        <Gallery content={gallery ?? defaultGallery} />
        <Testimonials content={testimonials ?? defaultTestimonials} />
        <Contact content={contact ?? defaultContact} />
      </main>
      <Footer />
    </div>
  );
}
