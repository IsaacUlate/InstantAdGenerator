import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Zap, Target, TrendingUp, Shield, Clock, BarChart3,
  CheckCircle2, ArrowRight, Sparkles, Play, Star
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Generate 1000+ Creatives in 10 Minutes",
    description: "Industrial-scale ad production. Stop wasting days on a handful of creatives.",
  },
  {
    icon: Target,
    title: "6 Proven Psychological Angles",
    description: "Pain, Desire, Objection, Transformation, Urgency, Social Proof — all covered automatically.",
  },
  {
    icon: TrendingUp,
    title: "Multi-Platform Ready",
    description: "Optimized for Meta Ads, TikTok Ads, YouTube, and Google — export directly.",
  },
  {
    icon: BarChart3,
    title: "Copy, Hooks, Scripts & Image Prompts",
    description: "Every creative format you need: ad copy, video scripts, hooks, and image generation prompts.",
  },
  {
    icon: Clock,
    title: "10x Faster Than Agencies",
    description: "What agencies charge $1,500/month for — done in minutes at a fraction of the cost.",
  },
  {
    icon: Shield,
    title: "Built for Winners",
    description: "Designed specifically for dropshippers, e-commerce brands, and performance marketers.",
  },
];

const angles = [
  { name: "Pain", color: "bg-red-500/10 text-red-400 border-red-500/20", desc: "Hit the frustration" },
  { name: "Desire", color: "bg-violet-500/10 text-violet-400 border-violet-500/20", desc: "Sell the dream" },
  { name: "Objection", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", desc: "Kill resistance" },
  { name: "Transformation", color: "bg-blue-500/10 text-blue-400 border-blue-500/20", desc: "Show the journey" },
  { name: "Urgency", color: "bg-orange-500/10 text-orange-400 border-orange-500/20", desc: "Create FOMO" },
  { name: "Social Proof", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", desc: "Build trust" },
];

const testimonials = [
  {
    name: "Carlos M.",
    role: "Dropshipper",
    text: "I used to spend $2,000/month on a creative agency. Now I generate better creatives in minutes for a fraction of the price.",
    stars: 5,
  },
  {
    name: "Sofia R.",
    role: "E-commerce Brand",
    text: "Our ROAS went from 1.8x to 4.2x after testing 50+ creatives generated in one session. Game changer.",
    stars: 5,
  },
  {
    name: "Diego L.",
    role: "Media Buyer",
    text: "The psychological angle system is genius. I can generate an entire testing matrix in one afternoon.",
    stars: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">InstantAdGenerator</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Results</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white">Log in</Button>
            </Link>
            <Link href="/register">
              <Button variant="gradient" size="sm">Start Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-zinc-950 to-zinc-950 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative">
          <Badge variant="secondary" className="mb-6 text-violet-400 border-violet-500/30 bg-violet-500/10">
            <Sparkles className="w-3 h-3 mr-1" /> AI-Powered Ad Creative Generation
          </Badge>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            Generate{" "}
            <span className="gradient-text">1000+ Ad Creatives</span>
            <br />That Actually Convert
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop paying agencies $1,500/month for 10 creatives. InstantAdGenerator produces high-converting
            ad copy, hooks, scripts, and image prompts in minutes — using 6 proven psychological angles.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/register">
              <Button variant="gradient" size="xl" className="w-full sm:w-auto gap-2">
                Start Generating Free <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="secondary" size="xl" className="w-full sm:w-auto gap-2">
              <Play className="w-4 h-4" /> Watch Demo
            </Button>
          </div>
          <div className="flex items-center justify-center gap-8 text-sm text-zinc-500">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 5 free creatives</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Angles showcase */}
      <section className="py-16 px-4 border-y border-zinc-800/50">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-zinc-500 text-sm mb-8 uppercase tracking-wider font-medium">6 Psychological Angles Engineered to Convert</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {angles.map((angle) => (
              <div key={angle.name} className={`rounded-xl border p-4 text-center ${angle.color}`}>
                <div className="font-bold text-sm mb-1">{angle.name}</div>
                <div className="text-xs opacity-70">{angle.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Scale Your Ads</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Built specifically for performance marketers who need volume, speed, and quality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="card-glow p-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 bg-zinc-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Real Results from Real Marketers</h2>
            <p className="text-zinc-400">Join hundreds of brands scaling their ad performance with AI.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-zinc-500 text-xs">{t.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-zinc-400">Start free. Scale as you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle>Free</CardTitle>
                <div className="text-3xl font-extrabold text-white mt-2">$0</div>
                <CardDescription>Forever free to try</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3 text-sm text-zinc-400 mb-6">
                  {["5 credits/month", "All 6 ad angles", "Ad copy + hooks", "Basic export"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="block">
                  <Button variant="outline" className="w-full border-zinc-700 text-white hover:bg-zinc-800">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="p-6 border-violet-500/50 bg-violet-950/20 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-violet-600 text-white border-0">Most Popular</Badge>
              </div>
              <CardHeader className="p-0 mb-6">
                <CardTitle>Pro Monthly</CardTitle>
                <div className="text-3xl font-extrabold text-white mt-2">$57<span className="text-base font-normal text-zinc-400">/mo</span></div>
                <CardDescription>100 credits/month</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3 text-sm text-zinc-400 mb-6">
                  {["100 credits/month", "All creative formats", "Video scripts", "Image prompts", "Priority generation", "Export to Meta Ads"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="block">
                  <Button variant="gradient" className="w-full">Start Pro Monthly</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle>Pro Annual</CardTitle>
                <div className="text-3xl font-extrabold text-white mt-2">$497<span className="text-base font-normal text-zinc-400">/yr</span></div>
                <CardDescription>Save 2 months free</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3 text-sm text-zinc-400 mb-6">
                  {["100 credits/month", "Everything in Monthly", "Early access features", "Dedicated support", "Agency dashboard", "Team collaboration"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="block">
                  <Button variant="secondary" className="w-full">Start Annual</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-2xl border border-violet-500/20 bg-violet-950/20 p-12">
            <h2 className="text-4xl font-bold mb-4">Ready to Scale Your Ad Creatives?</h2>
            <p className="text-zinc-400 mb-8">Join thousands of marketers generating winning ads with AI. Start free, no credit card required.</p>
            <Link href="/register">
              <Button variant="gradient" size="xl" className="gap-2">
                Generate Your First Ad Free <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-zinc-400">InstantAdGenerator</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Contact</a>
          </div>
          <div>© 2025 InstantAdGenerator. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
