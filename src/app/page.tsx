"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, LayoutDashboard, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex-1 container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
              <TrendingUp className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
              Income & Expenses
            </h1>
          </div>
          <h2 className="text-2xl font-semibold text-muted-foreground">
            Your AI-powered financial tracker
          </h2>
          <p className="text-xl text-muted-foreground">
            Track your income and expenses, get AI-powered insights, and take
            control of your finances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              Track Income
            </h3>
            <p className="text-sm text-muted-foreground">
              Log all your income sources and see what&apos;s coming in at a glance.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-red-500" />
              Monitor Expenses
            </h3>
            <p className="text-sm text-muted-foreground">
              Categorize and track your spending to understand where your money goes.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Bot className="h-4 w-4 text-primary" />
              AI Insights
            </h3>
            <p className="text-sm text-muted-foreground">
              Chat with AI to get personalized insights and spending recommendations.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button asChild size="lg">
            <Link href="/dashboard">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/chat">
              <Bot className="h-4 w-4 mr-2" />
              Ask AI
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
