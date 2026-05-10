"use client";

import {
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  BookOpen,
  Award,
  Atom,
  FlaskConical,
  Calculator,
  Calendar,
  Zap,
  Brain,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { MathDisplay, sampleFormulas } from "./math-display";
import { cn } from "@/lib/utils";

const performanceData = [
  { date: "Week 1", physics: 65, chemistry: 70, mathematics: 60 },
  { date: "Week 2", physics: 68, chemistry: 72, mathematics: 65 },
  { date: "Week 3", physics: 72, chemistry: 68, mathematics: 70 },
  { date: "Week 4", physics: 75, chemistry: 74, mathematics: 72 },
  { date: "Week 5", physics: 78, chemistry: 76, mathematics: 75 },
  { date: "Week 6", physics: 82, chemistry: 80, mathematics: 78 },
];

const topicStrengthData = [
  { topic: "Mechanics", score: 85 },
  { topic: "Electromagnetism", score: 72 },
  { topic: "Thermodynamics", score: 78 },
  { topic: "Organic Chem", score: 88 },
  { topic: "Calculus", score: 82 },
  { topic: "Algebra", score: 75 },
];

const radarData = [
  { subject: "Problem Solving", A: 85 },
  { subject: "Concept Clarity", A: 78 },
  { subject: "Time Management", A: 65 },
  { subject: "Accuracy", A: 82 },
  { subject: "Speed", A: 70 },
  { subject: "Application", A: 75 },
];

const weakTopics = [
  {
    topic: "Electromagnetic Induction",
    subject: "physics",
    accuracy: 45,
    formula: sampleFormulas.physics.electromagneticForce,
    recommendation: "Focus on Faraday's and Lenz's laws",
  },
  {
    topic: "Coordination Compounds",
    subject: "chemistry",
    accuracy: 52,
    formula: sampleFormulas.chemistry.nernstEquation,
    recommendation: "Review IUPAC naming conventions",
  },
  {
    topic: "Differential Equations",
    subject: "mathematics",
    accuracy: 48,
    formula: sampleFormulas.mathematics.derivative,
    recommendation: "Practice variable separable methods",
  },
];

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ElementType;
  subtitle?: string;
}

function StatCard({ title, value, change, icon: Icon, subtitle }: StatCardProps) {
  return (
    <Card className="border-border/50 bg-card">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
            {change !== undefined && (
              <div
                className={cn(
                  "mt-1 flex items-center gap-1 text-xs",
                  change >= 0 ? "text-success" : "text-destructive"
                )}
              >
                {change >= 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>{Math.abs(change)}% from last week</span>
              </div>
            )}
            {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const subjectIcons = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Calculator,
};

export function ProgressAnalytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Progress Analytics</h2>
        <p className="text-sm text-muted-foreground">
          Track your JEE preparation journey with detailed insights
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Overall Score"
          value="78%"
          change={5}
          icon={Target}
        />
        <StatCard
          title="Tests Completed"
          value="24"
          subtitle="This month"
          icon={BookOpen}
        />
        <StatCard
          title="Study Hours"
          value="128h"
          change={12}
          icon={Clock}
        />
        <StatCard
          title="Current Rank"
          value="#342"
          change={8}
          icon={Award}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Performance Trend */}
        <Card className="border-border/50 bg-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" />
              Performance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="physicsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.65 0.18 250)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.65 0.18 250)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="chemistryGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.7 0.16 165)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.7 0.16 165)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="mathGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.75 0.15 85)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.75 0.15 85)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.005 260)" />
                  <XAxis
                    dataKey="date"
                    stroke="oklch(0.6 0.005 260)"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="oklch(0.6 0.005 260)"
                    fontSize={12}
                    domain={[50, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.16 0.005 260)",
                      border: "1px solid oklch(0.25 0.005 260)",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "oklch(0.93 0.005 260)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="physics"
                    stroke="oklch(0.65 0.18 250)"
                    fillOpacity={1}
                    fill="url(#physicsGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="chemistry"
                    stroke="oklch(0.7 0.16 165)"
                    fillOpacity={1}
                    fill="url(#chemistryGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="mathematics"
                    stroke="oklch(0.75 0.15 85)"
                    fillOpacity={1}
                    fill="url(#mathGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground">Physics</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-accent" />
                <span className="text-xs text-muted-foreground">Chemistry</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-warning" />
                <span className="text-xs text-muted-foreground">Mathematics</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Radar */}
        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Brain className="h-4 w-4 text-primary" />
              Skill Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="oklch(0.25 0.005 260)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "oklch(0.6 0.005 260)", fontSize: 10 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "oklch(0.6 0.005 260)", fontSize: 10 }}
                  />
                  <Radar
                    name="Skills"
                    dataKey="A"
                    stroke="oklch(0.65 0.18 250)"
                    fill="oklch(0.65 0.18 250)"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Topic Strength & Weak Areas */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Topic Strength Bar */}
        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="h-4 w-4 text-warning" />
              Topic Strength
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicStrengthData} layout="vertical">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.25 0.005 260)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    stroke="oklch(0.6 0.005 260)"
                    fontSize={12}
                  />
                  <YAxis
                    dataKey="topic"
                    type="category"
                    stroke="oklch(0.6 0.005 260)"
                    fontSize={11}
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.16 0.005 260)",
                      border: "1px solid oklch(0.25 0.005 260)",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "oklch(0.93 0.005 260)" }}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                    {topicStrengthData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.score >= 80
                            ? "oklch(0.7 0.16 165)"
                            : entry.score >= 70
                            ? "oklch(0.65 0.18 250)"
                            : "oklch(0.75 0.15 85)"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weak Areas */}
        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-destructive" />
              Areas to Improve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weakTopics.map((topic, index) => {
                const Icon = subjectIcons[topic.subject as keyof typeof subjectIcons];
                return (
                  <div
                    key={index}
                    className="rounded-lg border border-border/50 bg-secondary/30 p-4"
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-primary" />
                        <span className="font-medium text-foreground">{topic.topic}</span>
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-destructive/20 text-destructive"
                      >
                        {topic.accuracy}% accuracy
                      </Badge>
                    </div>
                    <div className="mb-3">
                      <Progress value={topic.accuracy} className="h-1.5" />
                    </div>
                    <div className="mb-2 overflow-x-auto rounded bg-background/50 p-2 text-xs">
                      <MathDisplay math={topic.formula} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      💡 {topic.recommendation}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Study Schedule */}
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4 text-primary" />
            Recommended Study Plan for This Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-7">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
              <div
                key={day}
                className={cn(
                  "rounded-lg border p-3 text-center",
                  index === 0
                    ? "border-primary bg-primary/10"
                    : "border-border/50 bg-secondary/30"
                )}
              >
                <p className="text-xs font-medium text-muted-foreground">{day}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {
                    ["Physics", "Chemistry", "Math", "Physics", "Chemistry", "Revision", "Mock Test"][
                      index
                    ]
                  }
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {["3h", "3h", "4h", "3h", "3h", "5h", "3h"][index]}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
