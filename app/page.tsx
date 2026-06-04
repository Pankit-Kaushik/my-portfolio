import BackgroundLayer from "@/components/BackgroundLayer";
import GradientMesh from "@/components/GradientMesh";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";
import portfolio from "@/data/portfolio.json";
import type { PortfolioData } from "@/lib/types";

const data = portfolio as PortfolioData;

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <BackgroundLayer />
      <GradientMesh />
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero data={data.profile} stats={data.stats} />
          <Experience items={data.experience} />
          <Projects items={data.projects} />
          <Skills groups={data.skills} />
          <Achievements
            highlights={data.achievements}
            certifications={data.certifications}
          />
        </main>
        <Footer profile={data.profile} />
        <BackToTop />
      </div>
    </>
  );
}
