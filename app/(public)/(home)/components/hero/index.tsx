import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

export default function Hero() {
  return (
    <div className="flex items-center gap-20 h-full p-8">
      <div className="flex flex-col gap-4">
        <h4 className="text-6xl font-semibold">
          Find what you need when you need it with{" "}
          <span className="text-primary">AI Companion</span>
        </h4>
        <p className="text-xl">
          Accomplish more with Zoom Workplace: you AI-first work platform
          featuring AI Companion 2.0, included at no extra cost.*
        </p>
        <div className="flex items-center gap-3">
          <Button>Plans & Pricing</Button>
          <Button variant="ghost">Discover Zoom Workplace</Button>
        </div>
      </div>
      <Image src="/hero-image.png" width={800} height={800} alt="Hero Image" />
    </div>
  );
}