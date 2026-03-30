import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

import { Loader2, LogIn, LogOut, Plus, Save, Trash2, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAboutContent,
  useContactContent,
  useGalleryContent,
  useHeroContent,
  useIsAdmin,
  usePlansContent,
  useServicesContent,
  useTestimonialsContent,
  useTrainersContent,
  useUpdateContent,
} from "../hooks/useQueries";
import type {
  AboutContent,
  ContactContent,
  GalleryContent,
  GalleryItem,
  HeroContent,
  PlanItem,
  PlansContent,
  ServiceItem,
  ServicesContent,
  TestimonialItem,
  TestimonialsContent,
  TrainerItem,
  TrainersContent,
} from "../types/content";

// ----------- reusable field components -----------
function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      {htmlFor ? (
        <label
          htmlFor={htmlFor}
          className="block text-xs font-bold tracking-widest uppercase text-muted-foreground"
        >
          {label}
        </label>
      ) : (
        <p className="block text-xs font-bold tracking-widest uppercase text-muted-foreground">
          {label}
        </p>
      )}
      {children}
    </div>
  );
}

function inputClass() {
  return "bg-gym-surface border-gym-border text-white placeholder:text-muted-foreground focus:border-gym-red";
}

// -------- Tab editors --------

function HeroEditor({ init }: { init: HeroContent }) {
  const [data, setData] = useState<HeroContent>(init);
  const mut = useUpdateContent("hero");
  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Hero saved"),
      onError: () => toast.error("Save failed"),
    });
  return (
    <div className="space-y-4">
      <Field label="Headline (use \\n for line break)" htmlFor="hero-headline">
        <Input
          id="hero-headline"
          value={data.headline}
          onChange={(e) => setData({ ...data, headline: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Subtext" htmlFor="hero-subtext">
        <Textarea
          id="hero-subtext"
          value={data.subtext}
          onChange={(e) => setData({ ...data, subtext: e.target.value })}
          className={inputClass()}
          data-ocid="admin.textarea"
          rows={3}
        />
      </Field>
      <Field label="Primary CTA Label" htmlFor="hero-cta1">
        <Input
          id="hero-cta1"
          value={data.ctaPrimary}
          onChange={(e) => setData({ ...data, ctaPrimary: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Secondary CTA Label" htmlFor="hero-cta2">
        <Input
          id="hero-cta2"
          value={data.ctaSecondary}
          onChange={(e) => setData({ ...data, ctaSecondary: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Hero Image URL" htmlFor="hero-img">
        <Input
          id="hero-img"
          value={data.imageUrl ?? ""}
          onChange={(e) => setData({ ...data, imageUrl: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function AboutEditor({ init }: { init: AboutContent }) {
  const [data, setData] = useState<AboutContent>(init);
  const mut = useUpdateContent("about");
  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("About saved"),
      onError: () => toast.error("Save failed"),
    });
  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="about-heading">
        <Input
          id="about-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Description" htmlFor="about-desc">
        <Textarea
          id="about-desc"
          rows={4}
          value={data.description}
          onChange={(e) => setData({ ...data, description: e.target.value })}
          className={inputClass()}
          data-ocid="admin.textarea"
        />
      </Field>
      <Field label="Mission" htmlFor="about-mission">
        <Textarea
          id="about-mission"
          rows={2}
          value={data.mission}
          onChange={(e) => setData({ ...data, mission: e.target.value })}
          className={inputClass()}
          data-ocid="admin.textarea"
        />
      </Field>
      <Field label="Vision" htmlFor="about-vision">
        <Textarea
          id="about-vision"
          rows={2}
          value={data.vision}
          onChange={(e) => setData({ ...data, vision: e.target.value })}
          className={inputClass()}
          data-ocid="admin.textarea"
        />
      </Field>
      <Field label="Image URL" htmlFor="about-img">
        <Input
          id="about-img"
          value={data.imageUrl ?? ""}
          onChange={(e) => setData({ ...data, imageUrl: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function ServicesEditor({ init }: { init: ServicesContent }) {
  const [data, setData] = useState<ServicesContent>(init);
  const mut = useUpdateContent("services");
  const updateItem = (idx: number, patch: Partial<ServiceItem>) => {
    const items = [...data.items];
    items[idx] = { ...items[idx], ...patch };
    setData({ ...data, items });
  };
  const removeItem = (idx: number) => {
    setData({ ...data, items: data.items.filter((_, i) => i !== idx) });
  };
  const addItem = () => {
    setData({
      ...data,
      items: [
        ...data.items,
        {
          id: `s${Date.now()}`,
          title: "New Service",
          description: "",
          icon: "Dumbbell",
        },
      ],
    });
  };
  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Services saved"),
      onError: () => toast.error("Save failed"),
    });
  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="svc-heading">
        <Input
          id="svc-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      {data.items.map((item, i) => (
        <div
          key={item.id}
          className="p-4 border border-gym-border rounded-sm space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
              Service {i + 1}
            </span>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => removeItem(i)}
              data-ocid={`admin.delete_button.${i + 1}`}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          <Field label="Title" htmlFor={`svc-title-${i}`}>
            <Input
              id={`svc-title-${i}`}
              value={item.title}
              onChange={(e) => updateItem(i, { title: e.target.value })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Description" htmlFor={`svc-desc-${i}`}>
            <Textarea
              id={`svc-desc-${i}`}
              rows={2}
              value={item.description}
              onChange={(e) => updateItem(i, { description: e.target.value })}
              className={inputClass()}
              data-ocid="admin.textarea"
            />
          </Field>
        </div>
      ))}
      <Button
        variant="outline"
        onClick={addItem}
        className="w-full border-gym-border text-white hover:border-gym-red hover:text-gym-red"
        data-ocid="admin.primary_button"
      >
        <Plus className="w-4 h-4 mr-2" /> Add Service
      </Button>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function PlansEditor({ init }: { init: PlansContent }) {
  const [data, setData] = useState<PlansContent>(init);
  const mut = useUpdateContent("plans");
  const updatePlan = (idx: number, patch: Partial<PlanItem>) => {
    const items = [...data.items];
    items[idx] = { ...items[idx], ...patch };
    setData({ ...data, items });
  };
  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Plans saved"),
      onError: () => toast.error("Save failed"),
    });
  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="plans-heading">
        <Input
          id="plans-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      {data.items.map((plan, i) => (
        <div
          key={plan.id}
          className="p-4 border border-gym-border rounded-sm space-y-3"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-gym-red">
            {plan.name}
          </span>
          <Field label="Plan Name" htmlFor={`plan-name-${i}`}>
            <Input
              id={`plan-name-${i}`}
              value={plan.name}
              onChange={(e) => updatePlan(i, { name: e.target.value })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Price ($/mo)" htmlFor={`plan-price-${i}`}>
            <Input
              id={`plan-price-${i}`}
              type="number"
              value={plan.price}
              onChange={(e) => updatePlan(i, { price: Number(e.target.value) })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Features (one per line)" htmlFor={`plan-features-${i}`}>
            <Textarea
              id={`plan-features-${i}`}
              rows={5}
              value={plan.features.join("\n")}
              onChange={(e) =>
                updatePlan(i, {
                  features: e.target.value.split("\n").filter(Boolean),
                })
              }
              className={inputClass()}
              data-ocid="admin.textarea"
            />
          </Field>
          <Field label="Badge (optional)" htmlFor={`plan-badge-${i}`}>
            <Input
              id={`plan-badge-${i}`}
              value={plan.badge ?? ""}
              onChange={(e) => updatePlan(i, { badge: e.target.value })}
              className={inputClass()}
              placeholder="e.g. MOST POPULAR"
              data-ocid="admin.input"
            />
          </Field>
        </div>
      ))}
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function TrainersEditor({ init }: { init: TrainersContent }) {
  const [data, setData] = useState<TrainersContent>(init);
  const [uploading, setUploading] = useState<number | null>(null);
  const mut = useUpdateContent("trainers");

  const updateTrainer = (idx: number, patch: Partial<TrainerItem>) => {
    const items = [...data.items];
    items[idx] = { ...items[idx], ...patch };
    setData({ ...data, items });
  };

  const removeTrainer = (idx: number) => {
    setData({ ...data, items: data.items.filter((_, i) => i !== idx) });
  };

  const addTrainer = () => {
    setData({
      ...data,
      items: [
        ...data.items,
        {
          id: `t${Date.now()}`,
          name: "New Trainer",
          specialty: "",
          bio: "",
          imageUrl: "",
        },
      ],
    });
  };

  const handleImageUpload = async (idx: number, file: File) => {
    setUploading(idx);
    try {
      const url = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      updateTrainer(idx, { imageUrl: url });
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(null);
    }
  };

  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Trainers saved"),
      onError: () => toast.error("Save failed"),
    });

  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="trainers-heading">
        <Input
          id="trainers-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      {data.items.map((trainer, i) => (
        <div
          key={trainer.id}
          className="p-4 border border-gym-border rounded-sm space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
              Trainer {i + 1}
            </span>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => removeTrainer(i)}
              data-ocid={`admin.delete_button.${i + 1}`}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          <Field label="Name" htmlFor={`tr-name-${i}`}>
            <Input
              id={`tr-name-${i}`}
              value={trainer.name}
              onChange={(e) => updateTrainer(i, { name: e.target.value })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Specialty" htmlFor={`tr-spec-${i}`}>
            <Input
              id={`tr-spec-${i}`}
              value={trainer.specialty}
              onChange={(e) => updateTrainer(i, { specialty: e.target.value })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Bio" htmlFor={`tr-bio-${i}`}>
            <Textarea
              id={`tr-bio-${i}`}
              rows={2}
              value={trainer.bio}
              onChange={(e) => updateTrainer(i, { bio: e.target.value })}
              className={inputClass()}
              data-ocid="admin.textarea"
            />
          </Field>
          <Field label="Photo">
            <div className="flex items-center gap-3">
              {trainer.imageUrl && (
                <img
                  src={trainer.imageUrl}
                  alt={trainer.name}
                  className="w-12 h-12 object-cover rounded-sm"
                />
              )}
              <label className="flex-1 cursor-pointer">
                <div
                  className="flex items-center gap-2 px-3 py-2 bg-gym-surface border border-gym-border rounded-sm text-sm text-muted-foreground hover:border-gym-red hover:text-gym-red transition-colors"
                  data-ocid="admin.upload_button"
                >
                  {uploading === i ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  Upload Photo
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] &&
                    handleImageUpload(i, e.target.files[0])
                  }
                />
              </label>
            </div>
          </Field>
        </div>
      ))}
      <Button
        variant="outline"
        onClick={addTrainer}
        className="w-full border-gym-border text-white hover:border-gym-red hover:text-gym-red"
        data-ocid="admin.primary_button"
      >
        <Plus className="w-4 h-4 mr-2" /> Add Trainer
      </Button>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function GalleryEditor({ init }: { init: GalleryContent }) {
  const [data, setData] = useState<GalleryContent>(init);
  const [uploading, setUploading] = useState<number | null>(null);
  const mut = useUpdateContent("gallery");

  const updateItem = (idx: number, patch: Partial<GalleryItem>) => {
    const items = [...data.items];
    items[idx] = { ...items[idx], ...patch };
    setData({ ...data, items });
  };

  const removeItem = (idx: number) => {
    setData({ ...data, items: data.items.filter((_, i) => i !== idx) });
  };

  const addItem = () => {
    setData({
      ...data,
      items: [
        ...data.items,
        { id: `g${Date.now()}`, imageUrl: "", caption: "New Photo" },
      ],
    });
  };

  const handleImageUpload = async (idx: number, file: File) => {
    setUploading(idx);
    try {
      const url = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      updateItem(idx, { imageUrl: url });
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(null);
    }
  };

  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Gallery saved"),
      onError: () => toast.error("Save failed"),
    });

  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="gallery-heading">
        <Input
          id="gallery-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <div className="grid sm:grid-cols-2 gap-4">
        {data.items.map((item, i) => (
          <div
            key={item.id}
            className="p-3 border border-gym-border rounded-sm space-y-2"
          >
            {item.imageUrl && (
              <img
                src={item.imageUrl}
                alt={item.caption}
                className="w-full h-32 object-cover rounded-sm"
              />
            )}
            <Field label="Caption" htmlFor={`gal-cap-${i}`}>
              <Input
                id={`gal-cap-${i}`}
                value={item.caption}
                onChange={(e) => updateItem(i, { caption: e.target.value })}
                className={inputClass()}
                data-ocid="admin.input"
              />
            </Field>
            <div className="flex gap-2">
              <label className="flex-1 cursor-pointer">
                <div
                  className="flex items-center justify-center gap-1 px-2 py-1.5 bg-gym-surface border border-gym-border rounded-sm text-xs text-muted-foreground hover:border-gym-red hover:text-gym-red transition-colors"
                  data-ocid="admin.upload_button"
                >
                  {uploading === i ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Plus className="w-3 h-3" />
                  )}
                  Upload
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] &&
                    handleImageUpload(i, e.target.files[0])
                  }
                />
              </label>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => removeItem(i)}
                data-ocid={`admin.delete_button.${i + 1}`}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <Button
        variant="outline"
        onClick={addItem}
        className="w-full border-gym-border text-white hover:border-gym-red hover:text-gym-red"
        data-ocid="admin.primary_button"
      >
        <Plus className="w-4 h-4 mr-2" /> Add Photo
      </Button>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function TestimonialsEditor({ init }: { init: TestimonialsContent }) {
  const [data, setData] = useState<TestimonialsContent>(init);
  const mut = useUpdateContent("testimonials");
  const updateItem = (idx: number, patch: Partial<TestimonialItem>) => {
    const items = [...data.items];
    items[idx] = { ...items[idx], ...patch };
    setData({ ...data, items });
  };
  const removeItem = (idx: number) => {
    setData({ ...data, items: data.items.filter((_, i) => i !== idx) });
  };
  const addItem = () => {
    setData({
      ...data,
      items: [
        ...data.items,
        { id: `tm${Date.now()}`, name: "Member Name", review: "", rating: 5 },
      ],
    });
  };
  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Testimonials saved"),
      onError: () => toast.error("Save failed"),
    });
  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="test-heading">
        <Input
          id="test-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      {data.items.map((item, i) => (
        <div
          key={item.id}
          className="p-4 border border-gym-border rounded-sm space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
              Review {i + 1}
            </span>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => removeItem(i)}
              data-ocid={`admin.delete_button.${i + 1}`}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          <Field label="Name" htmlFor={`rev-name-${i}`}>
            <Input
              id={`rev-name-${i}`}
              value={item.name}
              onChange={(e) => updateItem(i, { name: e.target.value })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Review" htmlFor={`rev-text-${i}`}>
            <Textarea
              id={`rev-text-${i}`}
              rows={3}
              value={item.review}
              onChange={(e) => updateItem(i, { review: e.target.value })}
              className={inputClass()}
              data-ocid="admin.textarea"
            />
          </Field>
          <Field label="Rating (1-5)" htmlFor={`rev-rating-${i}`}>
            <Input
              id={`rev-rating-${i}`}
              type="number"
              min={1}
              max={5}
              value={item.rating}
              onChange={(e) =>
                updateItem(i, { rating: Number(e.target.value) })
              }
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
          <Field label="Result (optional)" htmlFor={`rev-result-${i}`}>
            <Input
              id={`rev-result-${i}`}
              value={item.result ?? ""}
              onChange={(e) => updateItem(i, { result: e.target.value })}
              className={inputClass()}
              data-ocid="admin.input"
            />
          </Field>
        </div>
      ))}
      <Button
        variant="outline"
        onClick={addItem}
        className="w-full border-gym-border text-white hover:border-gym-red hover:text-gym-red"
        data-ocid="admin.primary_button"
      >
        <Plus className="w-4 h-4 mr-2" /> Add Review
      </Button>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function ContactEditor({ init }: { init: ContactContent }) {
  const [data, setData] = useState<ContactContent>(init);
  const mut = useUpdateContent("contact");
  const save = () =>
    mut.mutate(data, {
      onSuccess: () => toast.success("Contact saved"),
      onError: () => toast.error("Save failed"),
    });
  return (
    <div className="space-y-4">
      <Field label="Heading" htmlFor="ct-heading">
        <Input
          id="ct-heading"
          value={data.heading}
          onChange={(e) => setData({ ...data, heading: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Phone" htmlFor="ct-phone">
        <Input
          id="ct-phone"
          value={data.phone}
          onChange={(e) => setData({ ...data, phone: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Email" htmlFor="ct-email">
        <Input
          id="ct-email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Address" htmlFor="ct-address">
        <Input
          id="ct-address"
          value={data.address}
          onChange={(e) => setData({ ...data, address: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <Field label="Hours" htmlFor="ct-hours">
        <Input
          id="ct-hours"
          value={data.hours}
          onChange={(e) => setData({ ...data, hours: e.target.value })}
          className={inputClass()}
          data-ocid="admin.input"
        />
      </Field>
      <SaveButton onClick={save} isPending={mut.isPending} />
    </div>
  );
}

function SaveButton({
  onClick,
  isPending,
}: { onClick: () => void; isPending: boolean }) {
  return (
    <Button
      onClick={onClick}
      disabled={isPending}
      className="bg-gym-red hover:bg-gym-red-dark text-white border-0"
      data-ocid="admin.save_button"
    >
      {isPending ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : (
        <Save className="w-4 h-4 mr-2" />
      )}
      {isPending ? "Saving..." : "Save Changes"}
    </Button>
  );
}

// -------- Main Admin Page --------
export default function AdminPage() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();

  const { data: hero } = useHeroContent();
  const { data: about } = useAboutContent();
  const { data: services } = useServicesContent();
  const { data: plans } = usePlansContent();
  const { data: trainers } = useTrainersContent();
  const { data: gallery } = useGalleryContent();
  const { data: testimonials } = useTestimonialsContent();
  const { data: contact } = useContactContent();

  // Not logged in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-6 text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gym-red rounded-sm flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h1 className="font-display text-3xl text-white tracking-wide mb-2">
              ADMIN PANEL
            </h1>
            <p className="text-muted-foreground text-sm">
              Iron Forge Gym — Content Management
            </p>
          </div>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full bg-gym-red hover:bg-gym-red-dark text-white border-0 h-11"
            data-ocid="admin.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Connecting...
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" /> Login with Internet Identity
              </>
            )}
          </Button>
          <a
            href="/"
            className="block text-sm text-muted-foreground hover:text-gym-red transition-colors"
            data-ocid="admin.link"
          >
            ← Back to website
          </a>
        </div>
      </div>
    );
  }

  // Logged in but checking admin
  if (checkingAdmin) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-8 h-8 text-gym-red animate-spin" />
      </div>
    );
  }

  // Not admin
  if (!isAdmin) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center p-4"
        data-ocid="admin.error_state"
      >
        <div className="text-center space-y-4">
          <h2 className="font-display text-2xl text-white tracking-wide">
            ACCESS DENIED
          </h2>
          <p className="text-muted-foreground text-sm">
            You don't have admin privileges.
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              onClick={clear}
              variant="outline"
              className="border-gym-border text-white"
              data-ocid="admin.secondary_button"
            >
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
            <a
              href="/"
              className="inline-flex items-center px-4 py-2 text-sm text-muted-foreground hover:text-gym-red transition-colors"
              data-ocid="admin.link"
            >
              ← Back to website
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 bg-gym-surface border-b border-gym-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gym-red rounded-sm flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-base tracking-wider text-white">
              IRON FORGE — ADMIN
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="text-xs text-muted-foreground hover:text-white transition-colors"
              data-ocid="admin.link"
            >
              View Site
            </a>
            <Button
              size="sm"
              variant="outline"
              className="border-gym-border text-white hover:border-gym-red hover:text-gym-red"
              onClick={clear}
              data-ocid="admin.secondary_button"
            >
              <LogOut className="w-3 h-3 mr-1" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-4xl text-white tracking-wide mb-2">
            CONTENT MANAGEMENT
          </h1>
          <p className="text-muted-foreground text-sm">
            Edit all website content below. Changes are saved to the blockchain.
          </p>
        </div>

        <Tabs defaultValue="hero">
          <TabsList
            className="bg-gym-surface border border-gym-border flex flex-wrap h-auto gap-1 p-1 mb-8"
            data-ocid="admin.tab"
          >
            {[
              "hero",
              "about",
              "services",
              "plans",
              "trainers",
              "gallery",
              "testimonials",
              "contact",
            ].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="capitalize tracking-widest text-xs font-bold uppercase data-[state=active]:bg-gym-red data-[state=active]:text-white"
                data-ocid="admin.tab"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="bg-gym-surface border border-gym-border rounded-sm p-6">
            <TabsContent value="hero">
              <HeroEditor init={hero ?? defaultHero} />
            </TabsContent>
            <TabsContent value="about">
              <AboutEditor init={about ?? defaultAbout} />
            </TabsContent>
            <TabsContent value="services">
              <ServicesEditor init={services ?? defaultServices} />
            </TabsContent>
            <TabsContent value="plans">
              <PlansEditor init={plans ?? defaultPlans} />
            </TabsContent>
            <TabsContent value="trainers">
              <TrainersEditor init={trainers ?? defaultTrainers} />
            </TabsContent>
            <TabsContent value="gallery">
              <GalleryEditor init={gallery ?? defaultGallery} />
            </TabsContent>
            <TabsContent value="testimonials">
              <TestimonialsEditor init={testimonials ?? defaultTestimonials} />
            </TabsContent>
            <TabsContent value="contact">
              <ContactEditor init={contact ?? defaultContact} />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
