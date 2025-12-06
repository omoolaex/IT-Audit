import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Shield,
  FileCheck,
  Server,
  Database,
  AlertTriangle,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  Download,
  RefreshCw,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import type { AuditResult, CategoryScore, AuditCategory } from "@shared/schema";
import { categoryLabels } from "@/lib/audit-questions";

const categoryIcons: Record<AuditCategory, typeof Shield> = {
  security: Shield,
  compliance: FileCheck,
  infrastructure: Server,
  dataManagement: Database,
};

const riskColors: Record<string, string> = {
  low: "hsl(142, 76%, 36%)",
  medium: "hsl(45, 93%, 47%)",
  high: "hsl(24, 100%, 50%)",
  critical: "hsl(0, 84%, 60%)",
};

const riskBgColors: Record<string, string> = {
  low: "bg-chart-2/10 text-chart-2",
  medium: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  high: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  critical: "bg-destructive/10 text-destructive",
};

const riskIcons: Record<string, typeof CheckCircle> = {
  low: CheckCircle,
  medium: AlertCircle,
  high: AlertTriangle,
  critical: XCircle,
};

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-primary" />
          <span className="font-display text-xl font-bold">IT Audit Pro</span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}

interface OverallScoreCardProps {
  score: number;
  percentage: number;
  riskLevel: string;
}

function OverallScoreCard({ score, percentage, riskLevel }: OverallScoreCardProps) {
  const RiskIcon = riskIcons[riskLevel];
  const color = riskColors[riskLevel];

  const chartData = [
    {
      name: "Score",
      value: percentage,
      fill: color,
    },
  ];

  return (
    <Card className="border-0 bg-card" data-testid="card-overall-score">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Overall Security Score
        </CardTitle>
        <CardDescription>Your comprehensive IT risk assessment</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-8">
          <div className="relative h-48 w-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="70%"
                outerRadius="100%"
                barSize={16}
                data={chartData}
                startAngle={90}
                endAngle={-270}
              >
                <RadialBar
                  background={{ fill: "hsl(var(--muted))" }}
                  dataKey="value"
                  cornerRadius={8}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-4xl font-bold">{percentage}%</span>
              <span className="text-sm text-muted-foreground">Score</span>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Risk Level</p>
              <div className="mt-1 flex items-center gap-2">
                <Badge className={`gap-1 ${riskBgColors[riskLevel]}`}>
                  <RiskIcon className="h-3 w-3" />
                  {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
                </Badge>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">What This Means</p>
              <p className="mt-1 text-sm">
                {riskLevel === "low" &&
                  "Your IT infrastructure is well-protected. Continue maintaining your security practices."}
                {riskLevel === "medium" &&
                  "There are some areas that need attention. Review the recommendations below to strengthen your security."}
                {riskLevel === "high" &&
                  "Significant vulnerabilities detected. Prioritize addressing the critical recommendations immediately."}
                {riskLevel === "critical" &&
                  "Urgent action required. Your systems are at significant risk. Address all critical issues immediately."}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface CategoryBreakdownCardProps {
  categoryScores: CategoryScore[];
}

function CategoryBreakdownCard({ categoryScores }: CategoryBreakdownCardProps) {
  const chartData = categoryScores.map((cat) => ({
    name: categoryLabels[cat.category].split(" ")[0],
    fullName: categoryLabels[cat.category],
    percentage: cat.percentage,
    riskLevel: cat.riskLevel,
  }));

  return (
    <Card className="border-0 bg-card" data-testid="card-category-breakdown">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-primary" />
          Category Breakdown
        </CardTitle>
        <CardDescription>Performance by audit category</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={{ fontSize: 12, fill: "hsl(var(--foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="rounded-lg border bg-popover p-3 shadow-md">
                        <p className="font-medium">{data.fullName}</p>
                        <p className="text-sm text-muted-foreground">
                          Score: {data.percentage}%
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={24}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={riskColors[entry.riskLevel]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

interface CategoryDetailCardsProps {
  categoryScores: CategoryScore[];
}

function CategoryDetailCards({ categoryScores }: CategoryDetailCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {categoryScores.map((cat) => {
        const Icon = categoryIcons[cat.category];
        const RiskIcon = riskIcons[cat.riskLevel];

        return (
          <Card key={cat.category} className="border-0 bg-card" data-testid={`card-category-detail-${cat.category}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{categoryLabels[cat.category]}</h4>
                    <p className="text-sm text-muted-foreground">
                      {cat.score}/{cat.maxScore} points
                    </p>
                  </div>
                </div>
                <Badge className={`gap-1 ${riskBgColors[cat.riskLevel]}`}>
                  <RiskIcon className="h-3 w-3" />
                  {cat.riskLevel}
                </Badge>
              </div>
              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Score</span>
                  <span className="font-medium">{cat.percentage}%</span>
                </div>
                <Progress
                  value={cat.percentage}
                  className="h-2"
                  style={
                    {
                      "--progress-background": riskColors[cat.riskLevel],
                    } as React.CSSProperties
                  }
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

interface RecommendationsCardProps {
  recommendations: AuditResult["recommendations"];
}

function RecommendationsCard({ recommendations }: RecommendationsCardProps) {
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  const sortedRecommendations = [...recommendations].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  const priorityColors: Record<string, string> = {
    high: "bg-destructive/10 text-destructive border-destructive/20",
    medium: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    low: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  };

  const priorityIcons: Record<string, typeof AlertTriangle> = {
    high: XCircle,
    medium: AlertTriangle,
    low: CheckCircle,
  };

  return (
    <Card className="border-0 bg-card" data-testid="card-recommendations">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileCheck className="h-5 w-5 text-primary" />
          Recommended Actions
        </CardTitle>
        <CardDescription>
          Prioritized recommendations to improve your security posture
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sortedRecommendations.map((rec, index) => {
          const Icon = categoryIcons[rec.category];
          const PriorityIcon = priorityIcons[rec.priority];

          return (
            <div
              key={index}
              className="flex items-start gap-4 rounded-lg border p-4"
              data-testid={`recommendation-${index}`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold">{rec.title}</h4>
                  <Badge variant="outline" className={`gap-1 ${priorityColors[rec.priority]}`}>
                    <PriorityIcon className="h-3 w-3" />
                    {rec.priority} priority
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function ResultsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-0 bg-card">
          <CardContent className="p-6">
            <Skeleton className="mb-4 h-6 w-48" />
            <div className="flex items-center gap-8">
              <Skeleton className="h-48 w-48 rounded-full" />
              <div className="flex-1 space-y-4">
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-20 w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-card">
          <CardContent className="p-6">
            <Skeleton className="mb-4 h-6 w-48" />
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border-0 bg-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div>
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="mt-1 h-4 w-24" />
                </div>
              </div>
              <Skeleton className="mt-4 h-2 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ResultsNotFound() {
  return (
    <Card className="mx-auto max-w-md border-0 bg-card" data-testid="card-results-not-found">
      <CardContent className="py-16 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-6 font-display text-xl font-bold">Results Not Found</h3>
        <p className="mt-2 text-muted-foreground">
          We couldn't find the audit results you're looking for.
        </p>
        <Link href="/audit">
          <Button className="mt-6 gap-2" data-testid="button-start-new-audit">
            <RefreshCw className="h-4 w-4" />
            Start New Audit
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default function Results() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery<{ result: AuditResult; businessInfo: { companyName: string } }>({
    queryKey: ["/api/audit/results", id],
    enabled: !!id,
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {isLoading && <ResultsSkeleton />}

        {error && <ResultsNotFound />}

        {data && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold sm:text-3xl" data-testid="text-results-title">
                  IT Audit Results
                </h1>
                <p className="text-muted-foreground" data-testid="text-company-name">
                  {data.businessInfo.companyName}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" className="gap-2" data-testid="button-download-report">
                  <Download className="h-4 w-4" />
                  Download Report
                </Button>
                <Link href="/audit">
                  <Button className="gap-2" data-testid="button-new-audit">
                    <RefreshCw className="h-4 w-4" />
                    New Audit
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <OverallScoreCard
                score={data.result.overallScore}
                percentage={data.result.overallPercentage}
                riskLevel={data.result.riskLevel}
              />
              <CategoryBreakdownCard categoryScores={data.result.categoryScores} />
            </div>

            <CategoryDetailCards categoryScores={data.result.categoryScores} />

            <RecommendationsCard recommendations={data.result.recommendations} />

            <Card className="border-0 bg-primary" data-testid="card-next-steps">
              <CardContent className="p-8 text-center">
                <h3 className="font-display text-xl font-bold text-primary-foreground">
                  Need Help Implementing These Recommendations?
                </h3>
                <p className="mt-2 text-primary-foreground/80">
                  Our IT security experts can help you address these findings and strengthen your
                  infrastructure.
                </p>
                <Button
                  variant="secondary"
                  className="mt-6 gap-2"
                  data-testid="button-contact-experts"
                >
                  Schedule a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
