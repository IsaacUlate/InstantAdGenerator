import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Zap, ExternalLink } from "lucide-react";
import { GUMROAD_PRODUCTS, CREDIT_PACKS, gumroadUrl } from "@/lib/gumroad";

export default async function BillingPage() {
  const session = await auth();
  const user = await db.user.findUnique({ where: { id: session!.user.id } });

  const isActive = user?.planStatus === "active";
  const currentPlan = user?.plan ?? "FREE";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Billing & Plans</h1>
        <p className="text-zinc-400">
          Current plan:{" "}
          <span className="text-violet-400 font-medium">{currentPlan}</span>
          {isActive && <Badge variant="success" className="ml-2 text-xs">Active</Badge>}
          {" · "}
          <span className="text-white font-medium">{user?.credits ?? 0} credits</span> remaining
        </p>
      </div>

      {/* How it works */}
      <div className="mb-8 p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 text-sm text-zinc-400">
        <span className="text-white font-medium">How to upgrade:</span> Click a plan below → complete purchase on Gumroad → credits are added to your account automatically. Already purchased?{" "}
        <span className="text-violet-400">Make sure you use the same email as your account here.</span>
      </div>

      {/* Subscriptions */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Subscription Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Monthly */}
          <Card className={`p-6 relative ${currentPlan === "MONTHLY" && isActive ? "border-violet-500/50 bg-violet-950/20" : ""}`}>
            {currentPlan === "MONTHLY" && isActive && (
              <div className="absolute -top-3 left-4">
                <Badge className="bg-violet-600 text-white border-0">Current Plan</Badge>
              </div>
            )}
            <CardHeader className="p-0 mb-4">
              <CardTitle>{GUMROAD_PRODUCTS.MONTHLY.name}</CardTitle>
              <div className="text-3xl font-extrabold text-white mt-2">
                ${GUMROAD_PRODUCTS.MONTHLY.price}
                <span className="text-base font-normal text-zinc-400">/mo</span>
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
                <Button variant="outline" className="w-full border-zinc-700 text-zinc-500" disabled>Active</Button>
              ) : (
                <Link href={gumroadUrl(GUMROAD_PRODUCTS.MONTHLY.permalink)} target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="gradient" className="w-full gap-2">
                    Buy on Gumroad <ExternalLink className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Annual */}
          <Card className={`p-6 relative ${currentPlan === "ANNUAL" && isActive ? "border-violet-500/50 bg-violet-950/20" : ""}`}>
            {currentPlan === "ANNUAL" && isActive && (
              <div className="absolute -top-3 left-4">
                <Badge className="bg-violet-600 text-white border-0">Current Plan</Badge>
              </div>
            )}
            <CardHeader className="p-0 mb-4">
              <CardTitle>{GUMROAD_PRODUCTS.ANNUAL.name}</CardTitle>
              <div className="text-3xl font-extrabold text-white mt-2">
                ${GUMROAD_PRODUCTS.ANNUAL.price}
                <span className="text-base font-normal text-zinc-400">/yr</span>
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
                <Button variant="outline" className="w-full border-zinc-700 text-zinc-500" disabled>Active</Button>
              ) : (
                <Link href={gumroadUrl(GUMROAD_PRODUCTS.ANNUAL.permalink)} target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="secondary" className="w-full gap-2">
                    Buy on Gumroad <ExternalLink className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Credit Packs */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">One-Time Credit Packs</h2>
        <p className="text-zinc-500 text-sm mb-4">Credits never expire. Great for testing volume.</p>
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
              <Link href={gumroadUrl(pack.permalink)} target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="secondary" className="w-full gap-2 text-sm">
                  Buy {pack.credits} Credits <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
