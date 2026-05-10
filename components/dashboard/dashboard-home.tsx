"use client";

import {
  TrendingUp,
  Clock,
  Target,
  BookOpen,
  Flame,
  ArrowRight,
  Play,
  Brain,
  Atom,
  FlaskConical,
  Calculator,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { MathDisplay, sampleFormulas } from "./math-display";

const quickStats = [
  {
    label: "Today&apos;s Goal",
    value: "4/6",
    subtext: "Topics covered",
    icon: Target,
    progress: 67,
  },
  {
    label: "Study Time",
    value: "3h 24m",
    subtext: "Today",
    icon: Clock,
    progress: 85,
  },
  {
    label: "Accuracy",
    value: "78%",
    subtext: "+5% this week",
    icon: TrendingUp,
    progress: 78,
  },
  {
    label: "Problems Solved",
    value: "156",
    subtext: "This week",
    icon: BookOpen,
    progress: 62,
  },
];

const recentTopics = [
  {
    subject: "Physics",
    topic: "Projectile Motion",
    formula: sampleFormulas.physics.projectileMotion,
    icon: Atom,
    progress: 85,
  },
  {
    subject: "Chemistry",
    topic: "Chemical Equilibrium",
    formula: sampleFormulas.chemistry.gibbsFreeEnergy,
    icon: FlaskConical,
    progress: 70,
  },
  {
    subject: "Mathematics",
    topic: "Integration",
    formula: sampleFormulas.mathematics.integration,
    icon: Calculator,
    progress: 60,
  },
];

const dailyChallenge = {
  title: "Physics Challenge",
  description: "Solve this projectile motion problem",
  question: "A ball is thrown at 45° with velocity 20 m/s. Find the maximum height.",
  formula: "H_{max} = \\frac{u^2 \\sin^2\\theta}{2g}",
  difficulty: "Medium",
  xp: 50,
};

export function DashboardHome() {
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? "Good Morning" : currentHour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {greeting}, Arjun! 👋
          </h1>
          <p className="mt-1 text-muted-foreground">
            Ready to ace your JEE preparation today?
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-warning/10 px-4 py-2">
          <Flame className="h-5 w-5 text-warning" />
          <div>
            <p className="text-sm font-semibold text-warning">12 Day Streak</p>
            <p className="text-xs text-muted-foreground">Keep it going!</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="border-border/50 bg-card">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{stat.subtext}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <Progress value={stat.progress} className="mt-4 h-1.5" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Continue Learning */}
        <Card className="border-border/50 bg-card lg:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Brain className="h-4 w-4 text-primary" />
                Continue Learning
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-primary">
                View All <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTopics.map((topic, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 rounded-lg border border-border/50 bg-secondary/30 p-4 transition-colors hover:border-primary/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <topic.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {topic.subject}
                    </Badge>
                    <span className="text-sm font-medium text-foreground">{topic.topic}</span>
                  </div>
                  <div className="mt-2 overflow-x-auto rounded bg-background/50 px-2 py-1 text-xs">
                    <MathDisplay math={topic.formula} />
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Progress value={topic.progress} className="h-1.5 flex-1" />
                    <span className="text-xs text-muted-foreground">{topic.progress}%</span>
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100">
                  <Play className="mr-1 h-3 w-3" />
                  Resume
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Daily Challenge */}
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              Daily Challenge
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="bg-warning/20 text-warning">
                {dailyChallenge.difficulty}
              </Badge>
              <span className="text-sm font-medium text-primary">+{dailyChallenge.xp} XP</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">{dailyChallenge.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{dailyChallenge.question}</p>
            </div>
            <div className="rounded-lg bg-background/50 p-4">
              <p className="mb-2 text-xs text-muted-foreground">Hint: Use this formula</p>
              <MathDisplay math={dailyChallenge.formula} block />
            </div>
            <Button className="w-full">
              <Play className="mr-2 h-4 w-4" />
              Start Challenge
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Formula of the Day */}
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-primary" />
            Formula of the Day
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-secondary/50 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Atom className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Physics</span>
              </div>
              <p className="mb-2 text-xs text-muted-foreground">Wave Equation</p>
              <div className="rounded bg-background/50 p-2 text-center">
                <MathDisplay math={sampleFormulas.physics.waveEquation} />
              </div>
            </div>
            <div className="rounded-lg bg-secondary/50 p-4">
              <div className="mb-2 flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-foreground">Chemistry</span>
              </div>
              <p className="mb-2 text-xs text-muted-foreground">Rate Constant (Arrhenius)</p>
              <div className="rounded bg-background/50 p-2 text-center">
                <MathDisplay math={sampleFormulas.chemistry.rateConstant} />
              </div>
            </div>
            <div className="rounded-lg bg-secondary/50 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Calculator className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium text-foreground">Mathematics</span>
              </div>
              <p className="mb-2 text-xs text-muted-foreground">Binomial Theorem</p>
              <div className="rounded bg-background/50 p-2 text-center">
                <MathDisplay math={sampleFormulas.mathematics.binomial} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
