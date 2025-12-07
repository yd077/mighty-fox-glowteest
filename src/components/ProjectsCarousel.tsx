"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote, Thermometer } from "lucide-react";

const ProjectsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      title: "Maison individuelle - Lille",
      before: "Classe G (450 kWh/m²/an)",
      after: "Classe B (75 kWh/m²/an)",
      savings: "-83%",
      duration: "6 mois",
      testimonial: "Grâce à FEC, notre facture est passée de 280€ à 45€ par mois. Un accompagnement irréprochable !",
      client: "Marie D., propriétaire",
      imageColor: "from-blue-900/30 to-emerald-900/30"
    },
    {
      title: "Copropriété - Paris 15e",
      before: "Classe F (320 kWh/m²/an)",
      after: "Classe C (110 kWh/m²/an)",
      savings: "-66%",
      duration: "8 mois",
      testimonial: "La coordination avec les 12 copropriétaires a été parfaite. Résultat : 15 000€ d'économies annuelles.",
      client: "Pierre L., syndic",
      imageColor: "from-purple-900/30 to-pink-900/30"
    },
    {
      title: "Commerce - Lyon",
      before: "Classe E (280 kWh/m²/an)",
      after: "Classe A (40 kWh/m²/an)",
      savings: "-86%",
      duration: "4 mois",
      testimonial: "Un investissement rentabilisé en 3 ans grâce aux aides et aux économies réalisées.",
      client: "Sophie M., gérante",
      imageColor: "from-amber-900/30 to-orange-900/30"
    },
    {
      title: "Immeuble collectif - Bordeaux",
      before: "Classe D (180 kWh/m²/an)",
      after: "Classe A+ (25 kWh/m²/an)",
      savings: "-86%",
      duration: "10 mois",
      testimonial: "Projet complexe mené à bien avec une optimisation maximale des aides publiques.",
      client: "Thomas R., investisseur",
      imageColor: "from-cyan-900/30 to-blue-900/30"
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-4xl font-bold mb-4">
            Nos <span className="text-green-500">Réalisations</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Des projets concrets qui témoignent de notre expertise et de notre engagement
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel */}
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className={`p-8 bg-gradient-to-br ${project.imageColor} rounded-2xl border border-white/10`}>
                    <div className="grid lg:grid-cols-2 gap-8">
                      {/* Left side - Project details */}
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-6">
                          {project.title}
                        </h3>
                        
                        {/* Before/After comparison */}
                        <div className="space-y-6">
                          <div className="p-4 bg-black/30 rounded-xl">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center text-red-400">
                                <Thermometer className="h-5 w-5 mr-2" />
                                <span className="font-bold">AVANT</span>
                              </div>
                              <div className="text-red-400 font-bold">{project.before}</div>
                            </div>
                            <div className="h-2 bg-gradient-to-r from-red-500 to-red-400 rounded-full" />
                          </div>

                          <div className="p-4 bg-black/30 rounded-xl">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center text-green-400">
                                <Thermometer className="h-5 w-5 mr-2" />
                                <span className="font-bold">APRÈS</span>
                              </div>
                              <div className="text-green-400 font-bold">{project.after}</div>
                            </div>
                            <div className="h-2 bg-gradient-to-r from-green-500 to-green-400 rounded-full" />
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mt-8">
                          <Card className="bg-black/40 border-gray-800">
                            <CardContent className="pt-6">
                              <div className="text-3xl font-bold text-green-500">{project.savings}</div>
                              <div className="text-gray-400 text-sm">Économies</div>
                            </CardContent>
                          </Card>
                          <Card className="bg-black/40 border-gray-800">
                            <CardContent className="pt-6">
                              <div className="text-3xl font-bold text-white">{project.duration}</div>
                              <div className="text-gray-400 text-sm">Durée des travaux</div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>

                      {/* Right side - Testimonial */}
                      <div className="relative">
                        <Quote className="absolute top-0 left-0 h-12 w-12 text-green-500/20" />
                        <div className="pt-10">
                          <div className="text-lg italic text-gray-300 mb-6">
                            "{project.testimonial}"
                          </div>
                          <div className="font-bold text-white">{project.client}</div>
                          
                          {/* Badges */}
                          <div className="flex flex-wrap gap-2 mt-8">
                            {["Isolation", "Pompe à chaleur", "Solaire", "VMC"].map((tech, idx) => (
                              <div 
                                key={idx}
                                className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-300"
                              >
                                {tech}
                              </div>
                            ))}
                          </div>

                          <Button className="w-full mt-8 bg-green-500 hover:bg-green-600">
                            Voir le projet détaillé
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full border border-white/10 transition-all"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full border border-white/10 transition-all"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-green-500 w-8"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;