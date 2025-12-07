import { useEffect } from "react";
import Header from "@/components/Header";
import EnergyScaleBar from "@/components/EnergyScaleBar";
import Hero from "@/components/Hero";
import TrustBand from "@/components/TrustBand";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import Footer from "@/components/Footer";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Index = () => {
  useEffect(() => {
    // Add scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-up");
        }
      });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll("section").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleAuditRequest = () => {
    showSuccess("Votre demande d'audit a été enregistrée. Nous vous contacterons dans les 24h.");
  };

  return (
    <div className="bg-[#1a1a1a]">
      <EnergyScaleBar />
      <Header />
      
      <main>
        <Hero />
        <TrustBand />
        <Services />
        <WhyUs />
        <ProjectsCarousel />
        
        {/* CTA Final Section */}
        <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="p-8 border-gradient rounded-2xl">
                <h2 className="text-4xl font-bold mb-6">
                  Prêt à <span className="text-green-500">révolutionner</span> votre consommation ?
                </h2>
                <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                  Demandez votre audit gratuit et découvrez les économies que vous pourriez réaliser.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg font-semibold transition-all hover:scale-105"
                    onClick={handleAuditRequest}
                  >
                    Demander mon Audit Gratuit
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-6 text-lg font-semibold transition-all hover:scale-105"
                  >
                    01 23 45 67 89
                  </Button>
                </div>
                <p className="text-gray-500 text-sm mt-6">
                  Audit gratuit • Devis sous 48h • Aides optimisées • Garantie résultats
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MadeWithDyad />

      {/* Floating CTA Button */}
      <Button
        onClick={handleAuditRequest}
        className="fixed bottom-8 right-8 z-40 bg-green-500 hover:bg-green-600 text-white shadow-2xl rounded-full p-4 animate-pulse"
        size="icon"
      >
        <MessageSquare className="h-6 w-6" />
        <span className="sr-only">Demander un audit</span>
      </Button>
    </div>
  );
};

export default Index;