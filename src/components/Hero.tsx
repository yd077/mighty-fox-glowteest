import { Button } from "@/components/ui/button";
import { PlayCircle, ArrowRight, Sparkles, Calculator, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90 z-20" />
        
        {/* Placeholder for video - In production replace with actual video */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900/50">
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#22c55e_1px,transparent_1px),linear-gradient(90deg,#22c55e_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Animated elements */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 relative z-30 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Ligne tricolore */}
          <div className="flex justify-center mb-6 md:mb-8">
            <div className="w-10 h-1 sm:w-12 md:w-16 h-1 bg-blue-600 mx-1"></div>
            <div className="w-10 h-1 sm:w-12 md:w-16 h-1 bg-white mx-1"></div>
            <div className="w-10 h-1 sm:w-12 md:w-16 h-1 bg-red-600 mx-1"></div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6 md:mb-8">
            <Sparkles className="h-4 w-4 text-green-500" />
            <span className="text-green-500 text-sm font-medium">Expert RGE Qualifié • France Rénov'</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 fade-up leading-tight">
            L'Expertise Française au service de votre{" "}
            <span className="bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient">
              Transition Énergétique
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 md:mb-10 max-w-3xl mx-auto fade-up delay-200 leading-relaxed">
            Audit, Conseil et Accompagnement RGE. Valorisez votre patrimoine et réduisez vos factures durablement.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center fade-up delay-400">
            <Button 
              size="lg" 
              className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/20 active:scale-95"
              onClick={() => navigate("/simuler-aides")}
            >
              <span className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Simuler mes aides
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="group border-2 border-white/20 hover:border-white hover:bg-white/5 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-95"
              onClick={() => navigate("/decouvrir-nos-services")}
            >
              <span className="flex items-center gap-2">
                <Building2 className="h-5 w-5 group-hover:text-green-500 transition-colors" />
                Découvrir nos services
              </span>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 md:mt-20 fade-up delay-500">
            {[
              { value: "50M€", label: "D'aides obtenues", icon: "💰" },
              { value: "2,500+", label: "Audits réalisés", icon: "📊" },
              { value: "85%", label: "Clients satisfaits", icon: "⭐" },
              { value: "-70%", label: "Consommation moyenne", icon: "📉" },
            ].map((stat, index) => (
              <div 
                key={index} 
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-5 hover:border-green-500/30 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="text-2xl sm:text-3xl font-bold text-green-500 mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-lg">{stat.icon}</span>
                  <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-green-500 rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;