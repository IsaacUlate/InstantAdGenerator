import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2, Images, Zap, TrendingUp, ArrowRight } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  const user = await db.user.findUnique({
    where: { id: session!.user.id },
    include: {
      _count: { select: { creatives: true } },
      creatives: { orderBy: { createdAt: "desc" }, take: 5 },
    },
  });

  const creditsUsedThisMonth = user?.creatives.reduce((acc, c) => acc + c.creditsUsed, 0) ?? 0;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-zinc-400">Ready to generate your next winning ad?</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-zinc-400 text-sm">Credits Left</span>
            <Zap className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{user?.credits ?? 0}</div>
          <div className="text-xs text-zinc-500 mt-1">1 image = 1 credit · 1 video = 3 credits</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-zinc-400 text-sm">Total Creatives</span>
            <Images className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{user?._count.creatives ?? 0}</div>
          <div className="text-xs text-zinc-500 mt-1">Generated all time</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-zinc-400 text-sm">Credits Used</span>
            <TrendingUp className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{creditsUsedThisMonth}</div>
          <div className="text-xs text-zinc-500 mt-1">This cycle</div>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card className="p-6 border-violet-500/20 bg-violet-950/20">
          <h3 className="font-semibold text-white mb-2">Generate New Creative</h3>
          <p className="text-zinc-400 text-sm mb-4">Use our 6-angle AI system to create high-converting ads in seconds.</p>
          <Link href="/generate">
            <Button variant="gradient" className="gap-2">
              <Wand2 className="w-4 h-4" /> Start Generating <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-white mb-2">Need More Credits?</h3>
          <p className="text-zinc-400 text-sm mb-4">Upgrade to Pro for 100 monthly credits or buy a credit pack.</p>
          <Link href="/billing">
            <Button variant="secondary" className="gap-2">
              <Zap className="w-4 h-4" /> View Plans
            </Button>
          </Link>
        </Card>
      </div>

      {/* Recent creatives */}
      {(user?.creatives.length ?? 0) > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Creatives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {user?.creatives.map((c) => (
                <div key={c.id} className="flex items-start justify-between p-3 rounded-lg bg-zinc-800/50 border border-zinc-700/50">
                  <div>
                    <div className="text-sm font-medium text-white">{c.title}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">
                      {c.angle} · {c.type} · {c.platform}
                    </div>
                  </div>
                  <div className="text-xs text-zinc-600">{new Date(c.createdAt).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
            <Link href="/creatives" className="block mt-4">
              <Button variant="ghost" size="sm" className="text-zinc-400 gap-1">
                View all creatives <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
