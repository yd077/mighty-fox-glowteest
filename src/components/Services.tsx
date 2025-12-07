import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Zap, BarChart, TrendingUp } from "lucide-react";
import { useState } from "react";

const Services = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      title: "Audit Énergétique",
      description: "Analyse complète de votre consommation et préconisations personnalisées",
      icon: <Home className="h-12 w-12" />,
      features: ["Diagnostic thermique", "Étude des consommations", "Plan de rénovation"],
      delay: 100
    },
    {
      title: "Rénovation Globale",
      description: "Accompagnement de A à Z dans votre projet de rénovation énergétique",
      icon: <Zap className="h-12 w-12" />,
      features: ["Maîtrise d'œuvre", "Coordination artisans", "Suivi des travaux"],
      delay: 200
    },
    {
      title: "AMO & Aides",
      description: "Optimisation des subventions et accompagnement administratif",
      icon: <BarChart className="h-12 w-12" />,
      features: ["Dossier MaPrimeRénov'", "CEE", "Éco-PTZ", "TVA réduite"],
      delay: 300
    },
    {
      title: "Suivi Performance",
      description: "Monitoring et garantie de résultats sur vos économies d'énergie",
      icon: <TrendingUp className="h-12 w-12" />,
      features: ["Suivi connecté", "Garantie d'économies", "Maintenance"],
      delay: 400
    },
  ];

  return (
    <section id="services" className="py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-4xl font-bold mb-4">
            Nos <span className="text-green-500">Services</span> sur Mesure
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            De l'audit à la réalisation, nous vous accompagnons dans chaque étape de votre transition énergétique
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Card 
                className={`h-full bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 transform hover:-translate-y-2 ${
                  hoveredCard === index ? "scale-[1.02]" : ""
                }`}
                style={{ animationDelay: `${service.delay}ms` }}
              >
                {/* Border gradient effect */}
                {hoveredCard === index && (
                  <div className="absolute inset-0 border-gradient rounded-lg" />
                )}

                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-green-500">{service.icon}</div>
                    <div className="text-2xl font-bold text-gray-700">0{index + 1}</div>
                  </div>
                  <CardTitle className="text-xl font-bold text-white mb-2">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-6 py-3 text-green-500 border border-green-500/30 rounded-lg hover:bg-green-500/10 transition-colors font-medium">
                    En savoir plus
                  </button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;