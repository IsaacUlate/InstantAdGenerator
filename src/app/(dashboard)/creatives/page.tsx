import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Wand2, Copy } from "lucide-react";
import CopyButton from "@/components/dashboard/CopyButton";

const angleColors: Record<string, string> = {
  PAIN: "text-red-400 border-red-500/30 bg-red-500/10",
  DESIRE: "text-violet-400 border-violet-500/30 bg-violet-500/10",
  OBJECTION: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
  TRANSFORMATION: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  URGENCY: "text-orange-400 border-orange-500/30 bg-orange-500/10",
  SOCIAL_PROOF: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
};

export default async function CreativesPage() {
  const session = await auth();
  const creatives = await db.creative.findMany({
    where: { userId: session!.user.id },
    orderBy: { createdAt: "desc" },
  });

  if (creatives.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-8">My Creatives</h1>
        <Card className="p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-4">
            <Wand2 className="w-6 h-6 text-violet-400" />
          </div>
          <h2 className="text-white font-semibold mb-2">No creatives yet</h2>
          <p className="text-zinc-500 text-sm mb-6">Generate your first ad creative to see it here.</p>
          <Link href="/generate">
            <Button variant="gradient" className="gap-2"><Wand2 className="w-4 h-4" /> Generate Now</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">My Creatives</h1>
          <p className="text-zinc-400 text-sm">{creatives.length} creative{creatives.length !== 1 ? "s" : ""} generated</p>
        </div>
        <Link href="/generate">
          <Button variant="gradient" size="sm" className="gap-2"><Wand2 className="w-4 h-4" /> New Creative</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {creatives.map((c) => (
          <Card key={c.id} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className={angleColors[c.angle] ?? ""} variant="outline">{c.angle}</Badge>
                <Badge variant="secondary">{c.type}</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-500">{c.platform}</Badge>
              </div>
              <CopyButton text={c.output} />
            </div>
            <h3 className="text-sm font-medium text-white mb-2 truncate">{c.title}</h3>
            <p className="text-zinc-400 text-xs leading-relaxed line-clamp-4">{c.output}</p>
            <div className="text-xs text-zinc-600 mt-3">{new Date(c.createdAt).toLocaleDateString()} · {c.creditsUsed} credit{c.creditsUsed !== 1 ? "s" : ""}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
