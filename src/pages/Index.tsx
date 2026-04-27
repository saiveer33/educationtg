import { Link } from "react-router-dom";
import { GraduationCap, Brain, School, BarChart3, ArrowRight, Star, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: BarChart3,
    title: "College Predictor",
    desc: "Enter your TS EAMCET rank and get personalized college & branch suggestions instantly.",
    link: "/predictor",
    color: "gradient-primary",
  },
  {
    icon: GraduationCap,
    title: "Branch Explorer",
    desc: "Explore all B.Tech branches with salary insights, career paths, and future scope.",
    link: "/branches",
    color: "gradient-accent",
  },
  {
    icon: School,
    title: "College Explorer",
    desc: "Browse top Telangana engineering colleges with placements, fees, and rankings.",
    link: "/colleges",
    color: "gradient-warm",
  },
  {
    icon: Brain,
    title: "AI Assistant",
    desc: "Get instant answers to your EAMCET queries using our intelligent chatbot.",
    link: "/dashboard",
    color: "gradient-hero",
  },
];

const stats = [
  { icon: School, value: "14+", label: "Colleges" },
  { icon: GraduationCap, value: "7", label: "Branches" },
  { icon: Users, value: "10K+", label: "Students Helped" },
  { icon: TrendingUp, value: "95%", label: "Accuracy" },
];

export default function Index() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container relative mx-auto px-4 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-elevated animate-float">
            <GraduationCap className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Choose Your Future
            <br />
            <span className="gradient-text">with Confidence</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80 md:text-xl">
            AI-powered TS EAMCET college predictor and career guidance platform.
            Get personalized suggestions for Telangana engineering colleges.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/predictor">
              <Button size="lg" className="gradient-primary text-primary-foreground px-8 text-base shadow-elevated hover:opacity-90 transition-opacity">
                Predict My College <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/colleges">
              <Button size="lg" variant="outline" className="px-8 text-base border-white/20 text-white hover:bg-white/10">
                Explore Colleges
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 matte-panel border-y-0">
        <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
              <div className="text-3xl font-bold text-white">{s.value}</div>
              <div className="text-sm text-white/60">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl text-white">
            Everything You Need
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-white/60">
            From rank-based predictions to detailed branch analysis — all in one place.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Link
                key={f.title}
                to={f.link}
                className="group rounded-2xl matte-card p-6 shadow-card hover:-translate-y-1"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${f.color}`}>
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
                <p className="text-sm text-white/70">{f.desc}</p>
                <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowRight className="ml-1 h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 matte-panel border-y-0">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5 fill-warning text-warning" />
              ))}
            </div>
            <blockquote className="mb-4 text-lg italic text-white/90">
              "EduPath helped me find the perfect college for my rank. The predictor was spot-on
              and saved me hours of research!"
            </blockquote>
            <p className="text-sm text-white/50">— Priya R., TS EAMCET 2024</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-white/40">
          <p>© 2025 EduPath TS. Built for TS EAMCET aspirants in Telangana.</p>
          <p className="mt-1">Cutoff data is approximate and for reference only.</p>
        </div>
      </footer>
    </div>
  );
}
