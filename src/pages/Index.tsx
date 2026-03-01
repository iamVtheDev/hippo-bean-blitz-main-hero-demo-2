import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LiveStats from "@/components/LiveStats";
import ChartSection from "@/components/ChartSection";
import Tokenomics from "@/components/Tokenomics";
import Roadmap from "@/components/Roadmap";
import Mission from "@/components/Mission";
import MemeWarRoom from "@/components/MemeWarRoom";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <LiveStats />
      <ChartSection />
      <Tokenomics />
      <Roadmap />
      <Mission />
      <MemeWarRoom />
      <Footer />
    </div>
  );
};

export default Index;
