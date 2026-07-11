import React from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import InsightFlow from "@/components/sections/InsightFlow";
import Dashboard from "@/components/sections/Dashboard";
import Signature from "@/components/sections/Signature";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <InsightFlow />
      <Dashboard />
      <Signature />
      <Footer />
    </main>
  );
}
