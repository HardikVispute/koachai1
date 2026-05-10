"use client";

import { useState } from "react";
import {
  Send,
  Sparkles,
  RefreshCw,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Atom,
  FlaskConical,
  Calculator,
  Upload,
  Lightbulb,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MathDisplay, sampleFormulas } from "./math-display";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  math?: string;
  steps?: { title: string; content: string; math?: string }[];
  timestamp: Date;
}

const suggestedQuestions = [
  {
    subject: "Physics",
    icon: Atom,
    question: "How to solve projectile motion problems?",
    formula: sampleFormulas.physics.projectileMotion,
  },
  {
    subject: "Chemistry",
    icon: FlaskConical,
    question: "Explain the Nernst equation",
    formula: sampleFormulas.chemistry.nernstEquation,
  },
  {
    subject: "Mathematics",
    icon: Calculator,
    question: "How to apply chain rule in differentiation?",
    formula: sampleFormulas.mathematics.derivative,
  },
];

const sampleConversation: Message[] = [
  {
    id: "1",
    role: "user",
    content: "How do I find the range of a projectile launched at an angle θ with initial velocity u?",
    timestamp: new Date(),
  },
  {
    id: "2",
    role: "assistant",
    content: "Great question! Let me explain the derivation of the projectile range formula step by step.",
    math: sampleFormulas.physics.projectileMotion,
    steps: [
      {
        title: "Step 1: Decompose Velocity",
        content: "The initial velocity u is decomposed into horizontal and vertical components:",
        math: "u_x = u\\cos\\theta, \\quad u_y = u\\sin\\theta",
      },
      {
        title: "Step 2: Time of Flight",
        content: "The total time of flight is found using vertical motion:",
        math: "T = \\frac{2u\\sin\\theta}{g}",
      },
      {
        title: "Step 3: Calculate Range",
        content: "Range is horizontal distance traveled in time T:",
        math: "R = u_x \\cdot T = u\\cos\\theta \\cdot \\frac{2u\\sin\\theta}{g} = \\frac{u^2 \\sin 2\\theta}{g}",
      },
    ],
    timestamp: new Date(),
  },
];

export function AIDoubtSolver() {
  const [messages, setMessages] = useState<Message[]>(sampleConversation);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I understand your question. Let me break this down for you...",
        steps: [
          {
            title: "Key Concept",
            content: "This problem involves understanding the fundamental principles.",
            math: "E = mc^2",
          },
        ],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, response]);
      setIsLoading(false);
    }, 1500);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
            <Sparkles className="h-6 w-6 text-primary" />
            AI Doubt Solver
          </h2>
          <p className="text-sm text-muted-foreground">
            Get instant help with JEE concepts, formulas, and problem-solving
          </p>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          New Chat
        </Button>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Chat Area */}
        <div className="flex flex-1 flex-col">
          <ScrollArea className="flex-1 rounded-lg border border-border bg-card p-4">
            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                      message.role === "user"
                        ? "bg-primary"
                        : "bg-gradient-to-br from-primary to-accent"
                    )}
                  >
                    {message.role === "user" ? (
                      <span className="text-xs font-medium text-primary-foreground">A</span>
                    ) : (
                      <Sparkles className="h-4 w-4 text-primary-foreground" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "max-w-[80%] space-y-3 rounded-lg p-4",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary"
                    )}
                  >
                    <p className="text-sm">{message.content}</p>

                    {message.math && (
                      <div className="rounded-md bg-background/50 p-3">
                        <p className="mb-2 text-xs text-muted-foreground">Final Formula:</p>
                        <MathDisplay math={message.math} block />
                      </div>
                    )}

                    {message.steps && (
                      <div className="space-y-3">
                        {message.steps.map((step, index) => (
                          <div
                            key={index}
                            className="rounded-md border border-border/50 bg-background/30 p-3"
                          >
                            <p className="mb-1 text-xs font-medium text-primary">
                              {step.title}
                            </p>
                            <p className="mb-2 text-sm text-foreground/80">{step.content}</p>
                            {step.math && (
                              <div className="overflow-x-auto rounded bg-background/50 p-2">
                                <MathDisplay math={step.math} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 border-t border-border/50 pt-3">
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <ThumbsUp className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <ThumbsDown className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                    <Sparkles className="h-4 w-4 animate-pulse text-primary-foreground" />
                  </div>
                  <div className="rounded-lg bg-secondary p-4">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"></span>
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:0.2s]"></span>
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="mt-4 space-y-3">
            <div className="relative">
              <Textarea
                placeholder="Ask any JEE doubt... (e.g., 'Explain integration by parts')"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                className="min-h-[80px] resize-none bg-secondary pr-24"
              />
              <div className="absolute bottom-3 right-3 flex gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Upload className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Suggested Questions Sidebar */}
        <Card className="hidden w-80 border-border/50 bg-card lg:block">
          <CardContent className="p-4">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-warning" />
              <h3 className="text-sm font-medium text-foreground">Suggested Questions</h3>
            </div>
            <div className="space-y-3">
              {suggestedQuestions.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestedQuestion(item.question)}
                  className="w-full rounded-lg border border-border/50 bg-secondary/50 p-3 text-left transition-colors hover:border-primary/30 hover:bg-secondary"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-primary" />
                    <Badge variant="secondary" className="text-xs">
                      {item.subject}
                    </Badge>
                  </div>
                  <p className="mb-2 text-sm text-foreground">{item.question}</p>
                  <div className="overflow-x-auto rounded bg-background/50 p-2 text-xs">
                    <MathDisplay math={item.formula} />
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
