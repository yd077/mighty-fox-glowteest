import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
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
      <div className="container mx-auto px-4 relative z-30 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Ligne tricolore */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-1 bg-blue-600 mx-1"></div>
            <div className="w-16 h-1 bg-white mx-1"></div>
            <div className="w-16 h-1 bg-red-600 mx-1"></div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 fade-up">
            L'Expertise Française au service de votre{" "}
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              Transition Énergétique
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto fade-up delay-200">
            Audit, Conseil et Accompagnement RGE. Valorisez votre patrimoine et réduisez vos factures durablement.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up delay-400">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg font-semibold transition-all hover:scale-105"
            >
              Simuler mes aides
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-6 text-lg font-semibold transition-all hover:scale-105"
            >
              <PlayCircle className="mr-2 h-5 w-5" />
              Découvrir nos services
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 fade-up delay-500">
            {[
              { value: "50M€", label: "D'aides obtenues" },
              { value: "2,500+", label: "Audits réalisés" },
              { value: "85%", label: "Clients satisfaits" },
              { value: "-70%", label: "Consommation moyenne" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-500 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;