import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Search,
  Star,
  SlidersHorizontal,
  BookOpen,
  Users,
  ShieldCheck,
  ArrowRight,
  MapPin,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Placeholder data
// ---------------------------------------------------------------------------

const SUBJECTS = [
  "All Subjects",
  "Mathematics",
  "Physics",
  "Chemistry",
  "English",
  "Programming",
  "Biology",
  "History",
];

const TUTORS = [
  {
    id: 1,
    name: "Dr. Emily Chen",
    avatar: "",
    initials: "EC",
    subjects: ["Mathematics", "Physics"],
    rating: 4.9,
    reviews: 128,
    hourlyRate: 850,
    location: "Bangkok, TH",
    bio: "PhD in Applied Mathematics. 8+ years teaching IB & university-level courses.",
    featured: true,
  },
  {
    id: 2,
    name: "James Patel",
    avatar: "",
    initials: "JP",
    subjects: ["Programming", "Mathematics"],
    rating: 4.8,
    reviews: 94,
    hourlyRate: 700,
    location: "Online",
    bio: "Senior software engineer & coding bootcamp instructor. Python, JS, Data Structures.",
    featured: false,
  },
  {
    id: 3,
    name: "Nattaporn W.",
    avatar: "",
    initials: "NW",
    subjects: ["Chemistry", "Biology"],
    rating: 4.7,
    reviews: 61,
    hourlyRate: 600,
    location: "Chiang Mai, TH",
    bio: "Medical graduate passionate about breaking down complex science for high schoolers.",
    featured: false,
  },
  {
    id: 4,
    name: "Sarah Williams",
    avatar: "",
    initials: "SW",
    subjects: ["English", "History"],
    rating: 5.0,
    reviews: 47,
    hourlyRate: 650,
    location: "Online",
    bio: "Cambridge-certified IELTS & TOEFL coach. Native speaker with 6 years' experience.",
    featured: true,
  },
  {
    id: 5,
    name: "Tanapat K.",
    avatar: "",
    initials: "TK",
    subjects: ["Physics", "Mathematics"],
    rating: 4.6,
    reviews: 83,
    hourlyRate: 550,
    location: "Bangkok, TH",
    bio: "Physics lecturer at a top Thai university. Specialises in ONET & university entrance prep.",
    featured: false,
  },
  {
    id: 6,
    name: "Mei-Ling Ho",
    avatar: "",
    initials: "MH",
    subjects: ["Programming", "English"],
    rating: 4.9,
    reviews: 112,
    hourlyRate: 750,
    location: "Online",
    bio: "Full-stack developer & ESL teacher. Runs weekly coding workshops for beginners.",
    featured: false,
  },
];

const STATS = [
  { icon: Users, label: "Active Students", value: "12,000+" },
  { icon: BookOpen, label: "Expert Tutors", value: "800+" },
  { icon: ShieldCheck, label: "Lessons Completed", value: "50,000+" },
  { icon: Star, label: "Average Rating", value: "4.8 / 5" },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background py-20 sm:py-28">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4 text-xs px-3 py-1 h-auto">
            Thailand&apos;s #1 Tutor Marketplace
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            Learn from the{" "}
            <span className="text-primary">best tutors</span>
            <br className="hidden sm:block" /> at your own pace
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-10">
            Connect with verified expert tutors for personalized one-on-one
            lessons — online or in-person. Any subject, any level, any schedule.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <Link
              href="/tutors"
              className={cn(
                buttonVariants({ size: "lg" }),
                "px-8 text-base h-12"
              )}
            >
              Find a Tutor
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              href="/register?role=tutor"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "px-8 text-base h-12"
              )}
            >
              Become a Tutor
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon className="w-5 h-5 text-primary mb-1" />
                <span className="text-xl font-bold">{value}</span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Search / Filter Bar ── */}
      <section className="sticky top-16 z-30 border-y border-border bg-background/95 backdrop-blur py-4 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            {/* Keyword search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, subject, or keyword…"
                className="pl-9 h-10"
              />
            </div>

            {/* Subject filter */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {SUBJECTS.map((subject) => (
                <button
                  key={subject}
                  className={cn(
                    "shrink-0 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors",
                    subject === "All Subjects"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {subject}
                </button>
              ))}
            </div>

            {/* Filter button */}
            <button
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "shrink-0 gap-1.5"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>
      </section>

      {/* ── Recommended Tutors ── */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Recommended Tutors
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Top-rated tutors chosen just for you
            </p>
          </div>
          <Link
            href="/tutors"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden sm:flex gap-1"
            )}
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TUTORS.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/tutors"
            className={cn(buttonVariants({ variant: "outline" }), "gap-1")}
          >
            View all tutors <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-muted/40 border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center mb-12">
            How TutorHub Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              {
                step: "1",
                title: "Search & Filter",
                desc: "Browse tutors by subject, price range, location, and rating.",
              },
              {
                step: "2",
                title: "View & Book",
                desc: "Check tutor profiles, read reviews, and request a session.",
              },
              {
                step: "3",
                title: "Learn & Grow",
                desc: "Attend your lesson and leave a review to help others.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-lg font-bold">
                  {step}
                </div>
                <h3 className="font-semibold text-base">{title}</h3>
                <p className="text-sm text-muted-foreground max-w-xs">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-primary text-primary-foreground py-14">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to start learning?
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            Join thousands of students already improving with TutorHub.
          </p>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "px-10 text-base h-12"
            )}
          >
            Create a Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TutorCard component
// ---------------------------------------------------------------------------

interface Tutor {
  id: number;
  name: string;
  avatar: string;
  initials: string;
  subjects: string[];
  rating: number;
  reviews: number;
  hourlyRate: number;
  location: string;
  bio: string;
  featured: boolean;
}

function TutorCard({ tutor }: { tutor: Tutor }) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader className="flex-row items-start gap-3">
        <Avatar className="w-12 h-12 shrink-0">
          <AvatarImage src={tutor.avatar} alt={tutor.name} />
          <AvatarFallback className="text-sm font-semibold">
            {tutor.initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <CardTitle className="truncate text-sm">{tutor.name}</CardTitle>
            {tutor.featured && (
              <Badge variant="default" className="text-[10px] px-1.5 shrink-0">
                Featured
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">{tutor.rating}</span>
            <span className="text-xs text-muted-foreground">
              ({tutor.reviews} reviews)
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <CardDescription className="line-clamp-2 text-xs leading-relaxed">
          {tutor.bio}
        </CardDescription>

        <div className="flex flex-wrap gap-1.5">
          {tutor.subjects.map((subject) => (
            <Badge key={subject} variant="secondary" className="text-xs">
              {subject}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="w-3 h-3" />
          {tutor.location}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <div>
          <span className="text-base font-bold">฿{tutor.hourlyRate}</span>
          <span className="text-xs text-muted-foreground"> / hr</span>
        </div>
        <Link
          href={`/tutors/${tutor.id}`}
          className={cn(buttonVariants({ size: "sm" }), "h-8")}
        >
          View Profile
        </Link>
      </CardFooter>
    </Card>
  );
}
