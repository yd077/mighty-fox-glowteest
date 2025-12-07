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
import { MessageSquare, Calculator, ArrowRight } from "lucide-react";
import { showSuccess } from "@/utils/toast";
import { Link } from "react-router-dom";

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
        
        {/* Navigation Vers les Nouvelles Pages */}
        <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Explorez nos <span className="text-green-500">services</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Découvrez nos outils et services pour optimiser votre transition énergétique
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Carte Simuler Aides */}
              <Link to="/simuler-aides">
                <div className="group bg-gradient-to-br from-gray-900 to-emerald-900/20 rounded-2xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-500 hover:scale-[1.02] cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-4 bg-green-500/10 rounded-xl">
                      <Calculator className="h-8 w-8 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-green-500 group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                    Simuler mes aides
                  </h3>
                  
                  <p className="text-gray-400 mb-6">
                    Calculez en quelques clics les aides auxquelles vous avez droit : MaPrimeRénov', CEE, aides locales.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {["MaPrimeRénov'", "CEE", "Aides locales"].map((badge, idx) => (
                      <div 
                        key={idx}
                        className="px-3 py-1 bg-white/5 rounded-full text-gray-300 text-xs hover:text-green-500 transition-colors duration-300"
                      >
                        {badge}
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                    Lancer la simulation
                  </Button>
                </div>
              </Link>
              
              {/* Carte Découvrir Services */}
              <Link to="/decouvrir-services">
                <div className="group bg-gradient-to-br from-gray-900 to-blue-900/20 rounded-2xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-500 hover:scale-[1.02] cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-4 bg-blue-500/10 rounded-xl">
                      <MessageSquare className="h-8 w-8 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-green-500 group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                    Découvrir nos services
                  </h3>
                  
                  <p className="text-gray-400 mb-6">
                    Audit énergétique, rénovation globale, accompagnement administratif : notre offre complète.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {["Audit RGE", "Rénovation", "AMO"].map((badge, idx) => (
                      <div 
                        key={idx}
                        className="px-3 py-1 bg-white/5 rounded-full text-gray-300 text-xs hover:text-blue-500 transition-colors duration-300"
                      >
                        {badge}
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white">
                    Voir nos services
                  </Button>
                </div>
              </Link>
            </div>
          </div>
        </section>
        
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