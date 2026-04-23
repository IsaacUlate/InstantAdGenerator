"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface Props {
  priceId: string;
  label: string;
  credits?: number;
  amount?: number;
  variant?: "gradient" | "secondary" | "outline";
}

export default function CheckoutButton({ priceId, label, credits, amount, variant = "gradient" }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId, credits, amount }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      setLoading(false);
    }
  }

  return (
    <Button variant={variant} className="w-full" onClick={handleClick} disabled={loading}>
      {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
      {label}
    </Button>
  );
}
