import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Zap, BarChart, TrendingUp, ArrowRight } from "lucide-react";
import { useState } from "react";

const Services = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      title: "Audit Énergétique",
      description: "Analyse complète de votre consommation et préconisations personnalisées",
      icon: <Home className="h-10 w-10 sm:h-12 sm:w-12" />,
      features: ["Diagnostic thermique", "Étude des consommations", "Plan de rénovation"],
      delay: 100,
      color: "from-blue-500/20 to-emerald-500/20"
    },
    {
      title: "Rénovation Globale",
      description: "Accompagnement de A à Z dans votre projet de rénovation énergétique",
      icon: <Zap className="h-10 w-10 sm:h-12 sm:w-12" />,
      features: ["Maîtrise d'œuvre", "Coordination artisans", "Suivi des travaux"],
      delay: 200,
      color: "from-green-500/20 to-yellow-500/20"
    },
    {
      title: "AMO & Aides",
      description: "Optimisation des subventions et accompagnement administratif",
      icon: <BarChart className="h-10 w-10 sm:h-12 sm:w-12" />,
      features: ["Dossier MaPrimeRénov'", "CEE", "Éco-PTZ", "TVA réduite"],
      delay: 300,
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Suivi Performance",
      description: "Monitoring et garantie de résultats sur vos économies d'énergie",
      icon: <TrendingUp className="h-10 w-10 sm:h-12 sm:w-12" />,
      features: ["Suivi connecté", "Garantie d'économies", "Maintenance"],
      delay: 400,
      color: "from-orange-500/20 to-red-500/20"
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4">
            <span className="text-green-500 text-sm font-medium">NOS SERVICES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Des <span className="text-green-500">Solutions</span> sur Mesure
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            De l'audit à la réalisation, nous vous accompagnons dans chaque étape de votre transition énergétique
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative group h-full"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Glow effect on hover */}
              {hoveredCard === index && (
                <div className="absolute inset-0 bg-gradient-to-br opacity-30 blur-xl transition-opacity duration-500"
                     style={{ background: service.color.replace('/20', '/40') }} />
              )}

              <Card 
                className={`h-full bg-gray-900/50 border-gray-800 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden
                  ${hoveredCard === index ? "scale-[1.02] shadow-2xl shadow-green-500/10" : ""}`}
                style={{ animationDelay: `${service.delay}ms` }}
              >
                {/* Animated border gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${service.color} text-white`}>
                      {service.icon}
                    </div>
                    <div className="text-2xl font-bold text-gray-700 group-hover:text-green-500/50 transition-colors duration-300">
                      0{index + 1}
                    </div>
                  </div>
                  <CardTitle className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400 text-sm sm:text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    {service.features.map((feature, idx) => (
                      <li 
                        key={idx} 
                        className="flex items-center text-gray-300 group/item hover:text-white transition-colors duration-300"
                      >
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 group-hover/item:scale-125 transition-transform duration-300" />
                        <span className="text-sm sm:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className="group/btn w-full py-2.5 sm:py-3 text-green-500 border border-green-500/30 rounded-lg hover:bg-green-500/10 transition-all duration-300 flex items-center justify-center gap-2 font-medium hover:border-green-500 hover:shadow-lg hover:shadow-green-500/10">
                    <span className="text-sm sm:text-base">En savoir plus</span>
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </CardContent>

                {/* Hover shine effect */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shine" />
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        .animate-shine {
          animation: shine 1.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Services;