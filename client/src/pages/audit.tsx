import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Shield,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Loader2,
  Building2,
  Mail,
  Users,
  Briefcase,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  businessInfoSchema,
  type BusinessInfo,
  type AuditResponse,
  type AuditCategory,
  type AuditResult,
  industryOptions,
  companySizeOptions,
} from "@shared/schema";
import { auditQuestions, categoryLabels } from "@/lib/audit-questions";

const categoryIcons: Record<AuditCategory, typeof Shield> = {
  security: Shield,
  compliance: CheckCircle,
  infrastructure: Building2,
  dataManagement: Users,
};

const categoryColors: Record<AuditCategory, string> = {
  security: "text-chart-1",
  compliance: "text-chart-3",
  infrastructure: "text-chart-4",
  dataManagement: "text-chart-2",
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

interface BusinessInfoStepProps {
  onNext: (data: BusinessInfo) => void;
}

function BusinessInfoStep({ onNext }: BusinessInfoStepProps) {
  const form = useForm<BusinessInfo>({
    resolver: zodResolver(businessInfoSchema),
    defaultValues: {
      companyName: "",
      industry: undefined,
      companySize: undefined,
      email: "",
    },
  });

  return (
    <Card className="mx-auto max-w-xl border-0 bg-card" data-testid="card-business-info">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Building2 className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="font-display text-2xl">Tell Us About Your Business</CardTitle>
        <CardDescription>
          This helps us tailor the audit to your industry and company size.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onNext)} className="space-y-6">
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        placeholder="Acme Corporation"
                        className="pl-10"
                        data-testid="input-company-name"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-industry">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Select your industry" />
                        </div>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {industryOptions.map((industry) => (
                        <SelectItem key={industry} value={industry} data-testid={`option-industry-${industry}`}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="companySize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Size</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-company-size">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Select company size" />
                        </div>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {companySizeOptions.map((size) => (
                        <SelectItem key={size} value={size} data-testid={`option-size-${size}`}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        type="email"
                        placeholder="you@company.com"
                        className="pl-10"
                        data-testid="input-email"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full gap-2" data-testid="button-continue">
              Continue to Audit
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

interface QuestionStepProps {
  currentQuestion: number;
  totalQuestions: number;
  question: typeof auditQuestions[0];
  selectedValue: number | undefined;
  onSelect: (value: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  canGoBack: boolean;
}

function QuestionStep({
  currentQuestion,
  totalQuestions,
  question,
  selectedValue,
  onSelect,
  onNext,
  onPrevious,
  canGoBack,
}: QuestionStepProps) {
  const Icon = categoryIcons[question.category];
  const color = categoryColors[question.category];

  return (
    <Card className="mx-auto max-w-2xl border-0 bg-card" data-testid={`card-question-${question.id}`}>
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          <Icon className={`h-5 w-5 ${color}`} />
          <span className="text-sm font-medium text-muted-foreground">
            {categoryLabels[question.category]}
          </span>
        </div>
        <CardTitle className="font-display text-xl leading-relaxed">
          {question.question}
        </CardTitle>
        <CardDescription>
          Question {currentQuestion} of {totalQuestions}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup
          value={selectedValue?.toString()}
          onValueChange={(val) => onSelect(parseInt(val))}
          className="space-y-3"
        >
          {question.options.map((option) => (
            <div key={option.value}>
              <Label
                htmlFor={`option-${option.value}`}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors hover-elevate ${
                  selectedValue === option.value
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                data-testid={`label-option-${question.id}-${option.value}`}
              >
                <RadioGroupItem
                  value={option.value.toString()}
                  id={`option-${option.value}`}
                  data-testid={`radio-option-${question.id}-${option.value}`}
                />
                <span className="flex-1">{option.label}</span>
              </Label>
            </div>
          ))}
        </RadioGroup>

        <div className="flex items-center justify-between gap-4 pt-4">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={!canGoBack}
            className="gap-2"
            data-testid="button-previous"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button
            onClick={onNext}
            disabled={selectedValue === undefined}
            className="gap-2"
            data-testid="button-next"
          >
            {currentQuestion === totalQuestions ? "Submit Audit" : "Next Question"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

interface SubmittingStepProps {
  isPending: boolean;
}

function SubmittingStep({ isPending }: SubmittingStepProps) {
  return (
    <Card className="mx-auto max-w-md border-0 bg-card" data-testid="card-submitting">
      <CardContent className="py-16 text-center">
        {isPending ? (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <h3 className="mt-6 font-display text-xl font-bold">Analyzing Your Responses</h3>
            <p className="mt-2 text-muted-foreground">
              Our AI is evaluating your IT infrastructure against industry best practices...
            </p>
          </>
        ) : (
          <>
            <CheckCircle className="mx-auto h-12 w-12 text-chart-2" />
            <h3 className="mt-6 font-display text-xl font-bold">Analysis Complete!</h3>
            <p className="mt-2 text-muted-foreground">Redirecting to your results...</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function Audit() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<"business-info" | "questions" | "submitting">("business-info");
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Map<string, number>>(new Map());

  const currentQuestion = auditQuestions[currentQuestionIndex];
  const progress = useMemo(() => {
    if (step === "business-info") return 0;
    if (step === "submitting") return 100;
    return Math.round(((currentQuestionIndex + 1) / auditQuestions.length) * 100);
  }, [step, currentQuestionIndex]);

  const submitMutation = useMutation({
    mutationFn: async (data: { businessInfo: BusinessInfo; responses: AuditResponse[] }) => {
      const response = await apiRequest("POST", "/api/audit/submit", data);
      return response as { result: AuditResult; id: string };
    },
    onSuccess: (data) => {
      setTimeout(() => {
        setLocation(`/results/${data.id}`);
      }, 1500);
    },
    onError: (error) => {
      toast({
        title: "Error submitting audit",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
      setStep("questions");
    },
  });

  const handleBusinessInfoSubmit = (data: BusinessInfo) => {
    setBusinessInfo(data);
    setStep("questions");
  };

  const handleSelectAnswer = (value: number) => {
    setResponses(new Map(responses.set(currentQuestion.id, value)));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < auditQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      setStep("business-info");
    }
  };

  const handleSubmit = () => {
    if (!businessInfo) return;

    setStep("submitting");

    const auditResponses: AuditResponse[] = Array.from(responses.entries()).map(
      ([questionId, value]) => ({
        questionId,
        value,
      })
    );

    submitMutation.mutate({
      businessInfo,
      responses: auditResponses,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Audit Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" data-testid="progress-audit" />
          </div>

          {step === "business-info" && (
            <BusinessInfoStep onNext={handleBusinessInfoSubmit} />
          )}

          {step === "questions" && currentQuestion && (
            <QuestionStep
              currentQuestion={currentQuestionIndex + 1}
              totalQuestions={auditQuestions.length}
              question={currentQuestion}
              selectedValue={responses.get(currentQuestion.id)}
              onSelect={handleSelectAnswer}
              onNext={handleNextQuestion}
              onPrevious={handlePreviousQuestion}
              canGoBack={currentQuestionIndex > 0 || step === "questions"}
            />
          )}

          {step === "submitting" && (
            <SubmittingStep isPending={submitMutation.isPending} />
          )}
        </div>
      </main>
    </div>
  );
}
