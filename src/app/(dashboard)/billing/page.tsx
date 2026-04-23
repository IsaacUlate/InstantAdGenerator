import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Zap, CreditCard } from "lucide-react";
import CheckoutButton from "@/components/dashboard/CheckoutButton";
import { PLANS, CREDIT_PACKS } from "@/lib/stripe";

export default async function BillingPage() {
  const session = await auth();
  const user = await db.user.findUnique({
    where: { id: session!.user.id },
    include: { subscription: true },
  });

  const isActive = user?.subscription?.status === "ACTIVE";
  const currentPlan = user?.plan ?? "FREE";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Billing & Plans</h1>
        <p className="text-zinc-400">
          Current plan: <span className="text-violet-400 font-medium">{currentPlan}</span> ·{" "}
          <span className="text-white font-medium">{user?.credits ?? 0} credits</span> remaining
        </p>
      </div>

      {/* Subscription Plans */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Subscription Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className={`p-6 relative ${currentPlan === "MONTHLY" && isActive ? "border-violet-500/50 bg-violet-950/20" : ""}`}>
            {currentPlan === "MONTHLY" && isActive && (
              <div className="absolute -top-3 left-4">
                <Badge className="bg-violet-600 text-white border-0">Current Plan</Badge>
              </div>
            )}
            <CardHeader className="p-0 mb-4">
              <CardTitle>Pro Monthly</CardTitle>
              <div className="text-3xl font-extrabold text-white mt-2">
                $57<span className="text-base font-normal text-zinc-400">/mo</span>
              </div>
              <CardDescription>100 credits every month</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="space-y-2 text-sm text-zinc-400 mb-5">
                {["100 credits/month", "All creative formats", "Video scripts (3cr)", "Priority generation"].map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{i}
                  </li>
                ))}
              </ul>
              {currentPlan === "MONTHLY" && isActive ? (
                <Button variant="outline" className="w-full border-zinc-700 text-zinc-400" disabled>Active</Button>
              ) : (
                <CheckoutButton priceId={PLANS.MONTHLY.priceId!} label="Upgrade to Monthly" />
              )}
            </CardContent>
          </Card>

          <Card className={`p-6 relative ${currentPlan === "ANNUAL" && isActive ? "border-violet-500/50 bg-violet-950/20" : ""}`}>
            {currentPlan === "ANNUAL" && isActive && (
              <div className="absolute -top-3 left-4">
                <Badge className="bg-violet-600 text-white border-0">Current Plan</Badge>
              </div>
            )}
            <CardHeader className="p-0 mb-4">
              <CardTitle>Pro Annual</CardTitle>
              <div className="text-3xl font-extrabold text-white mt-2">
                $497<span className="text-base font-normal text-zinc-400">/yr</span>
              </div>
              <CardDescription>Save 2 months · 100 credits/month</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="space-y-2 text-sm text-zinc-400 mb-5">
                {["100 credits/month", "Everything in Monthly", "Early access features", "Dedicated support"].map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{i}
                  </li>
                ))}
              </ul>
              {currentPlan === "ANNUAL" && isActive ? (
                <Button variant="outline" className="w-full border-zinc-700 text-zinc-400" disabled>Active</Button>
              ) : (
                <CheckoutButton priceId={PLANS.ANNUAL.priceId!} label="Upgrade to Annual" />
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Credit Packs */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">One-Time Credit Packs</h2>
        <p className="text-zinc-500 text-sm mb-4">Need more credits? Buy a pack — they never expire.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CREDIT_PACKS.map((pack) => (
            <Card key={pack.credits} className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{pack.label}</div>
                  <div className="text-xs text-zinc-500">{pack.credits} credits</div>
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-3">${pack.price}</div>
              <CheckoutButton
                priceId=""
                credits={pack.credits}
                amount={pack.price}
                label={`Buy ${pack.credits} Credits`}
                variant="secondary"
              />
            </Card>
          ))}
        </div>
      </div>

      {/* Billing Portal */}
      {isActive && (
        <div className="mt-8 p-4 rounded-lg border border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-white flex items-center gap-2"><CreditCard className="w-4 h-4 text-zinc-400" /> Manage Subscription</div>
            <div className="text-xs text-zinc-500 mt-0.5">Update payment method, view invoices, or cancel.</div>
          </div>
          <form action="/api/stripe/portal" method="POST">
            <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-white">
              Billing Portal
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
