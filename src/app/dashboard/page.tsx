"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { UserProfile } from "@/components/auth/user-profile";
import { Button } from "@/components/ui/button";
import { useDiagnostics } from "@/hooks/use-diagnostics";
import { useSession } from "@/lib/auth-client";

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const { isAiReady, loading: diagnosticsLoading } = useDiagnostics();

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <Lock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h1 className="text-2xl font-bold mb-2">Protected Page</h1>
            <p className="text-muted-foreground mb-6">
              You need to sign in to access the dashboard
            </p>
          </div>
          <UserProfile />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 border border-border rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Total Income</p>
          <p className="text-3xl font-bold text-green-500">$0.00</p>
          <p className="text-xs text-muted-foreground mt-1">No transactions yet</p>
        </div>
        <div className="p-6 border border-border rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
          <p className="text-3xl font-bold text-red-500">$0.00</p>
          <p className="text-xs text-muted-foreground mt-1">No transactions yet</p>
        </div>
        <div className="p-6 border border-border rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Net Balance</p>
          <p className="text-3xl font-bold">$0.00</p>
          <p className="text-xs text-muted-foreground mt-1">Income minus expenses</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border border-border rounded-lg">
          <h2 className="text-xl font-semibold mb-2">AI Assistant</h2>
          <p className="text-muted-foreground mb-4">
            Ask AI for insights about your income and spending habits.
          </p>
          {(diagnosticsLoading || !isAiReady) ? (
            <Button disabled={true}>Ask AI</Button>
          ) : (
            <Button asChild>
              <Link href="/chat">Ask AI</Link>
            </Button>
          )}
        </div>

        <div className="p-6 border border-border rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Profile</h2>
          <p className="text-muted-foreground mb-4">
            Signed in as {session.user.name}
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Name:</strong> {session.user.name}
            </p>
            <p>
              <strong>Email:</strong> {session.user.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
