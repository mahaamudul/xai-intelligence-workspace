import React from "react";
import Hero from "@/components/sections/Hero";
import InsightFlow from "@/components/sections/InsightFlow";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <InsightFlow />
    </main>
  );
}
