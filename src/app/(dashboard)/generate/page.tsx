"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wand2, Loader2, Copy, CheckCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const ANGLES = [
  { value: "PAIN", label: "Pain", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Frustration & problems" },
  { value: "DESIRE", label: "Desire", color: "text-violet-400 border-violet-500/30 bg-violet-500/10", desc: "Dreams & wants" },
  { value: "OBJECTION", label: "Objection", color: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10", desc: "Kill resistance" },
  { value: "TRANSFORMATION", label: "Transformation", color: "text-blue-400 border-blue-500/30 bg-blue-500/10", desc: "Before & after" },
  { value: "URGENCY", label: "Urgency", color: "text-orange-400 border-orange-500/30 bg-orange-500/10", desc: "FOMO & scarcity" },
  { value: "SOCIAL_PROOF", label: "Social Proof", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10", desc: "Testimonials & trust" },
];

const TYPES = [
  { value: "COPY", label: "Ad Copy", cost: 1, desc: "Headline + body + CTA" },
  { value: "HOOK", label: "5 Hooks", cost: 1, desc: "Scroll-stopping openers" },
  { value: "VIDEO_SCRIPT", label: "Video Script", cost: 3, desc: "30-60s script" },
  { value: "IMAGE_PROMPT", label: "Image Prompt", cost: 1, desc: "For AI image tools" },
];

const PLATFORMS = ["META", "TIKTOK", "YOUTUBE", "GOOGLE"];

export default function GeneratePage() {
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [angle, setAngle] = useState("PAIN");
  const [type, setType] = useState("COPY");
  const [platform, setPlatform] = useState("META");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleGenerate() {
    if (!productName || !productDescription || !targetAudience) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productName, productDescription, targetAudience, angle, type, platform }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Generation failed.");
      return;
    }

    setResult(data.creative.output);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const selectedType = TYPES.find((t) => t.value === type);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Generate Ad Creative</h1>
        <p className="text-zinc-400">Fill in your product details, choose an angle and format.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Form */}
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="text-sm font-semibold text-zinc-300 mb-4">Product Info</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-zinc-400 mb-1.5 block">Product name</label>
                <Input placeholder="e.g. SlimBelt Pro" value={productName} onChange={(e) => setProductName(e.target.value)} />
              </div>
              <div>
                <label className="text-xs text-zinc-400 mb-1.5 block">What does it do? (key benefits)</label>
                <Textarea
                  placeholder="e.g. Posture-correcting belt that reduces back pain in 15 minutes/day..."
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  className="h-24"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400 mb-1.5 block">Target audience</label>
                <Input placeholder="e.g. Women 30-50 with chronic back pain" value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} />
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-zinc-300 mb-4">Psychological Angle</h2>
            <div className="grid grid-cols-2 gap-2">
              {ANGLES.map((a) => (
                <button
                  key={a.value}
                  onClick={() => setAngle(a.value)}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all",
                    angle === a.value ? a.color : "border-zinc-700 text-zinc-500 hover:border-zinc-600"
                  )}
                >
                  <div className="font-medium text-sm">{a.label}</div>
                  <div className="text-xs opacity-70">{a.desc}</div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-zinc-300 mb-4">Creative Format</h2>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {TYPES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setType(t.value)}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all",
                    type === t.value
                      ? "border-violet-500/50 bg-violet-500/10 text-violet-300"
                      : "border-zinc-700 text-zinc-500 hover:border-zinc-600"
                  )}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-medium text-sm">{t.label}</span>
                    <Badge variant="outline" className="text-xs px-1.5 py-0 border-zinc-600">{t.cost}cr</Badge>
                  </div>
                  <div className="text-xs opacity-70">{t.desc}</div>
                </button>
              ))}
            </div>
            <div>
              <label className="text-xs text-zinc-400 mb-2 block">Platform</label>
              <div className="flex gap-2 flex-wrap">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                      platform === p
                        ? "border-violet-500/50 bg-violet-500/10 text-violet-300"
                        : "border-zinc-700 text-zinc-500 hover:border-zinc-600"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <Button
            variant="gradient"
            size="lg"
            className="w-full gap-2"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
            ) : (
              <><Wand2 className="w-4 h-4" /> Generate ({selectedType?.cost} credit{selectedType?.cost !== 1 ? "s" : ""})</>
            )}
          </Button>
        </div>

        {/* Right: Result */}
        <div>
          <Card className={cn("h-full min-h-96 p-5 transition-all", result ? "border-violet-500/30" : "")}>
            {result ? (
              <div className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-violet-400" />
                    <span className="text-sm font-medium text-white">Generated Creative</span>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-zinc-400" onClick={handleCopy}>
                    {copied ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                </div>
                <div className="flex-1 bg-zinc-800/50 rounded-lg p-4 overflow-auto">
                  <pre className="text-zinc-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">{result}</pre>
                </div>
                <Button variant="secondary" size="sm" className="mt-4 w-full" onClick={handleGenerate} disabled={loading}>
                  Regenerate
                </Button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
                  <Wand2 className="w-7 h-7 text-violet-400" />
                </div>
                <h3 className="text-white font-medium mb-2">Your creative will appear here</h3>
                <p className="text-zinc-500 text-sm max-w-xs">
                  Fill in your product details, choose an angle and format, then click Generate.
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
