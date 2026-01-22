// app/page.tsx
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Logos from "@/app/components/Logo";
import LatestJobs from "@/app/components/LatestJob";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Logos />
      <LatestJobs />
      <Footer />
    </main>
  );
}