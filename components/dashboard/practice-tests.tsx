"use client";

import { useState } from "react";
import {
  Clock,
  Target,
  Play,
  CheckCircle2,
  Lock,
  BookOpen,
  Atom,
  FlaskConical,
  Calculator,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MathDisplay, sampleFormulas } from "./math-display";
import { cn } from "@/lib/utils";

interface TestCardProps {
  title: string;
  subject: "physics" | "chemistry" | "mathematics";
  questions: number;
  duration: number;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "available" | "completed" | "locked";
  score?: number;
  sampleFormula: string;
}

const subjectIcons = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Calculator,
};

const difficultyColors = {
  Easy: "bg-success/20 text-success",
  Medium: "bg-warning/20 text-warning",
  Hard: "bg-destructive/20 text-destructive",
};

function TestCard({
  title,
  subject,
  questions,
  duration,
  difficulty,
  status,
  score,
  sampleFormula,
}: TestCardProps) {
  const Icon = subjectIcons[subject];

  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold">{title}</CardTitle>
              <p className="text-xs capitalize text-muted-foreground">{subject}</p>
            </div>
          </div>
          {status === "completed" && score !== undefined && (
            <Badge variant="secondary" className="bg-success/20 text-success">
              {score}%
            </Badge>
          )}
          {status === "locked" && (
            <Lock className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Sample Formula Preview */}
        <div className="rounded-lg bg-secondary/30 p-3">
          <p className="mb-1 text-xs text-muted-foreground">Sample Question Type:</p>
          <div className="overflow-x-auto text-sm">
            <MathDisplay math={sampleFormula} />
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Target className="h-4 w-4" />
            <span>{questions} Questions</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration} min</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className={cn("text-xs", difficultyColors[difficulty])}>
            {difficulty}
          </Badge>
          <Button
            size="sm"
            variant={status === "completed" ? "outline" : "default"}
            disabled={status === "locked"}
            className={cn(
              status === "completed" && "border-success/50 text-success hover:bg-success/10"
            )}
          >
            {status === "completed" ? (
              <>
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Review
              </>
            ) : status === "locked" ? (
              "Locked"
            ) : (
              <>
                <Play className="mr-1 h-3 w-3" />
                Start Test
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const tests: TestCardProps[] = [
  {
    title: "Mechanics Full Test",
    subject: "physics",
    questions: 30,
    duration: 60,
    difficulty: "Hard",
    status: "available",
    sampleFormula: sampleFormulas.physics.projectileMotion,
  },
  {
    title: "Organic Chemistry Basics",
    subject: "chemistry",
    questions: 25,
    duration: 45,
    difficulty: "Medium",
    status: "completed",
    score: 86,
    sampleFormula: sampleFormulas.chemistry.idealGas,
  },
  {
    title: "Calculus & Integration",
    subject: "mathematics",
    questions: 20,
    duration: 40,
    difficulty: "Hard",
    status: "available",
    sampleFormula: sampleFormulas.mathematics.integration,
  },
  {
    title: "Thermodynamics",
    subject: "chemistry",
    questions: 20,
    duration: 35,
    difficulty: "Medium",
    status: "completed",
    score: 92,
    sampleFormula: sampleFormulas.chemistry.gibbsFreeEnergy,
  },
  {
    title: "Electromagnetic Waves",
    subject: "physics",
    questions: 25,
    duration: 50,
    difficulty: "Medium",
    status: "available",
    sampleFormula: sampleFormulas.physics.electromagneticForce,
  },
  {
    title: "Complex Numbers",
    subject: "mathematics",
    questions: 15,
    duration: 30,
    difficulty: "Easy",
    status: "locked",
    sampleFormula: sampleFormulas.mathematics.eulerFormula,
  },
];

export function PracticeTests() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredTests =
    activeTab === "all"
      ? tests
      : tests.filter((test) => test.subject === activeTab);

  const completedTests = tests.filter((t) => t.status === "completed").length;
  const totalTests = tests.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Practice Tests</h2>
          <p className="text-sm text-muted-foreground">
            Sharpen your skills with topic-wise and full-length tests
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Progress</p>
            <p className="text-lg font-semibold text-foreground">
              {completedTests}/{totalTests} Completed
            </p>
          </div>
          <div className="h-12 w-12">
            <Progress
              value={(completedTests / totalTests) * 100}
              className="h-2"
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-secondary">
          <TabsTrigger value="all" className="gap-2">
            <BookOpen className="h-4 w-4" />
            All Subjects
          </TabsTrigger>
          <TabsTrigger value="physics" className="gap-2">
            <Atom className="h-4 w-4" />
            Physics
          </TabsTrigger>
          <TabsTrigger value="chemistry" className="gap-2">
            <FlaskConical className="h-4 w-4" />
            Chemistry
          </TabsTrigger>
          <TabsTrigger value="mathematics" className="gap-2">
            <Calculator className="h-4 w-4" />
            Mathematics
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTests.map((test, index) => (
              <TestCard key={index} {...test} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
