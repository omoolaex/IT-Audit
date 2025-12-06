import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Shield,
  FileCheck,
  Server,
  Database,
  CheckCircle,
  ArrowRight,
  Clock,
  Zap,
  BarChart3,
  FileText,
  Star,
  Lock,
  Users,
  Building2,
} from "lucide-react";
import { categoryLabels, categoryDescriptions } from "@/lib/audit-questions";

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-primary" />
          <span className="font-display text-xl font-bold" data-testid="text-logo">
            IT Audit Pro
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/audit">
            <Button data-testid="button-header-start-audit">Start Free Audit</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="container relative mx-auto px-4 text-center">
        <Badge variant="secondary" className="mb-6" data-testid="badge-trust">
          <Lock className="mr-1 h-3 w-3" />
          Trusted by 500+ businesses worldwide
        </Badge>
        <h1
          className="mx-auto max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          data-testid="text-hero-headline"
        >
          Identify IT Risks Before
          <span className="block text-primary">They Become Problems</span>
        </h1>
        <p
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground lg:text-xl"
          data-testid="text-hero-subheadline"
        >
          Get a comprehensive IT audit covering security, compliance, infrastructure, and
          data management. Receive actionable insights in just 10 minutes.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/audit">
            <Button size="lg" className="gap-2" data-testid="button-hero-start-audit">
              Start Free Audit
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" asChild data-testid="button-hero-learn-more">
            <a href="#how-it-works">Learn How It Works</a>
          </Button>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-chart-2" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-chart-2" />
            <span>Instant results</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-chart-2" />
            <span>100% confidential</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuePropositionSection() {
  const benefits = [
    {
      icon: Shield,
      title: "Comprehensive Security Assessment",
      description:
        "Evaluate your security posture across 40+ risk factors including access controls, threat protection, and vulnerability management.",
    },
    {
      icon: FileCheck,
      title: "Compliance Gap Analysis",
      description:
        "Identify gaps in regulatory compliance including GDPR, HIPAA, SOC 2, and industry-specific requirements.",
    },
    {
      icon: Zap,
      title: "Actionable Recommendations",
      description:
        "Receive prioritized, practical recommendations with clear implementation steps to strengthen your IT infrastructure.",
    },
  ];

  return (
    <section className="py-20 lg:py-24" id="benefits">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl" data-testid="text-value-headline">
            Everything You Need to Secure Your Business
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our comprehensive audit covers all aspects of your IT infrastructure to identify
            vulnerabilities and provide clear guidance.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-0 bg-card" data-testid={`card-benefit-${index}`}>
              <CardContent className="p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: FileText,
      title: "Answer Questions",
      description: "Complete our comprehensive questionnaire covering security, compliance, infrastructure, and data management.",
      time: "10 minutes",
    },
    {
      number: "02",
      icon: Zap,
      title: "AI-Powered Analysis",
      description: "Our intelligent scoring system analyzes your responses against industry best practices and benchmarks.",
      time: "Instant",
    },
    {
      number: "03",
      icon: BarChart3,
      title: "View Results Dashboard",
      description: "Access your personalized dashboard with risk scores, category breakdowns, and visual analytics.",
      time: "Immediate",
    },
    {
      number: "04",
      icon: FileCheck,
      title: "Get Recommendations",
      description: "Receive prioritized, actionable recommendations tailored to your specific vulnerabilities.",
      time: "Detailed report",
    },
  ];

  return (
    <section className="bg-muted/30 py-20 lg:py-24" id="how-it-works">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl" data-testid="text-how-it-works-headline">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get your IT audit results in four simple steps. No technical expertise required.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative" data-testid={`step-${index}`}>
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-border lg:block" />
              )}
              <Card className="relative border-0 bg-card">
                <CardContent className="p-6 text-center">
                  <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="font-display text-lg font-bold">{step.number}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mb-3 text-sm text-muted-foreground">{step.description}</p>
                  <Badge variant="outline" className="gap-1">
                    <Clock className="h-3 w-3" />
                    {step.time}
                  </Badge>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditCategoriesSection() {
  const categories = [
    {
      key: "security",
      icon: Shield,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      key: "dataManagement",
      icon: Database,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      key: "compliance",
      icon: FileCheck,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      key: "infrastructure",
      icon: Server,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ];

  return (
    <section className="py-20 lg:py-24" id="categories">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl" data-testid="text-categories-headline">
            Comprehensive Audit Coverage
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our audit evaluates four critical areas of your IT infrastructure to provide a
            complete picture of your security posture.
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => (
            <Card
              key={category.key}
              className="hover-elevate border-0 bg-card transition-all"
              data-testid={`card-category-${category.key}`}
            >
              <CardContent className="flex items-start gap-4 p-6">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${category.bgColor}`}>
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-semibold">
                    {categoryLabels[category.key]}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {categoryDescriptions[category.key]}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  const testimonials = [
    {
      quote:
        "The IT audit identified critical vulnerabilities we had no idea existed. The recommendations were clear and actionable.",
      author: "Sarah Chen",
      role: "CTO",
      company: "TechFlow Solutions",
    },
    {
      quote:
        "We achieved SOC 2 compliance faster than expected thanks to the detailed gap analysis. Highly recommend for any growing startup.",
      author: "Michael Torres",
      role: "VP of Engineering",
      company: "DataSync Inc",
    },
    {
      quote:
        "The scoring system helped us prioritize our security investments. We fixed the most critical issues first and saw immediate ROI.",
      author: "Jennifer Walsh",
      role: "IT Director",
      company: "MedCare Group",
    },
  ];

  const stats = [
    { value: "10,000+", label: "Audits Completed" },
    { value: "500+", label: "Companies Trust Us" },
    { value: "40+", label: "Risk Factors Analyzed" },
    { value: "98%", label: "Customer Satisfaction" },
  ];

  return (
    <section className="bg-muted/30 py-20 lg:py-24" id="testimonials">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl" data-testid="text-social-proof-headline">
            Trusted by IT Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what technology leaders are saying about our IT audit platform.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 bg-card" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-chart-4 text-chart-4" />
                  ))}
                </div>
                <p className="mb-6 text-muted-foreground">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <p className="font-display text-3xl font-bold text-primary lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 lg:py-24" id="cta">
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden border-0 bg-primary" data-testid="card-cta">
          <CardContent className="p-8 md:p-12 lg:p-16">
            <div className="mx-auto max-w-2xl text-center">
              <Building2 className="mx-auto mb-6 h-12 w-12 text-primary-foreground opacity-80" />
              <h2
                className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl"
                data-testid="text-cta-headline"
              >
                Ready to Audit Your IT Infrastructure?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Get a comprehensive assessment of your security posture in just 10 minutes.
                No credit card required.
              </p>
              <Link href="/audit">
                <Button
                  size="lg"
                  variant="secondary"
                  className="mt-8 gap-2"
                  data-testid="button-cta-start-audit"
                >
                  Get Your Free Audit
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <p className="mt-4 text-sm text-primary-foreground/60">
                Your data is encrypted and never shared with third parties.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-display font-bold">IT Audit Pro</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Helping businesses identify and remediate IT risks since 2020.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ValuePropositionSection />
        <HowItWorksSection />
        <AuditCategoriesSection />
        <SocialProofSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
