"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote, Thermometer, ArrowUpRight, Star } from "lucide-react";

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
      imageColor: "from-blue-900/30 to-emerald-900/30",
      rating: 5
    },
    {
      title: "Copropriété - Paris 15e",
      before: "Classe F (320 kWh/m²/an)",
      after: "Classe C (110 kWh/m²/an)",
      savings: "-66%",
      duration: "8 mois",
      testimonial: "La coordination avec les 12 copropriétaires a été parfaite. Résultat : 15 000€ d'économies annuelles.",
      client: "Pierre L., syndic",
      imageColor: "from-purple-900/30 to-pink-900/30",
      rating: 5
    },
    {
      title: "Commerce - Lyon",
      before: "Classe E (280 kWh/m²/an)",
      after: "Classe A (40 kWh/m²/an)",
      savings: "-86%",
      duration: "4 mois",
      testimonial: "Un investissement rentabilisé en 3 ans grâce aux aides et aux économies réalisées.",
      client: "Sophie M., gérante",
      imageColor: "from-amber-900/30 to-orange-900/30",
      rating: 5
    },
    {
      title: "Immeuble collectif - Bordeaux",
      before: "Classe D (180 kWh/m²/an)",
      after: "Classe A+ (25 kWh/m²/an)",
      savings: "-86%",
      duration: "10 mois",
      testimonial: "Projet complexe mené à bien avec une optimisation maximale des aides publiques.",
      client: "Thomas R., investisseur",
      imageColor: "from-cyan-900/30 to-blue-900/30",
      rating: 5
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16 fade-up">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4">
            <span className="text-green-500 text-sm font-medium">NOS RÉALISATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Des <span className="text-green-500">Projets</span> Concrets
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Découvrez comment nous transformons les logements énergivores en habitats performants
          </p>
        </div>

        <div className="relative max-w-5xl xl:max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl md:rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div key={index} className="w-full flex-shrink-0 p-2">
                  <div className={`p-6 sm:p-8 bg-gradient-to-br ${project.imageColor} rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-500 group`}>
                    <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
                      {/* Left side - Project details */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors duration-300">
                            {project.title}
                          </h3>
                          
                          {/* Rating */}
                          <div className="flex items-center gap-1 mb-4">
                            {[...Array(project.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        </div>
                        
                        {/* Before/After comparison */}
                        <div className="space-y-4">
                          <div className="p-4 bg-black/30 rounded-xl hover:bg-black/40 transition-all duration-300 group/comparison">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center text-red-400 group-hover/comparison:text-red-300">
                                <Thermometer className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                                <span className="font-bold text-sm sm:text-base">AVANT</span>
                              </div>
                              <div className="text-red-400 font-bold text-sm sm:text-base group-hover/comparison:text-red-300">
                                {project.before}
                              </div>
                            </div>
                            <div className="h-2 bg-gradient-to-r from-red-500 to-red-400 rounded-full group-hover/comparison:from-red-600 group-hover/comparison:to-red-500 transition-all duration-300" />
                          </div>

                          <div className="p-4 bg-black/30 rounded-xl hover:bg-black/40 transition-all duration-300 group/comparison">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center text-green-400 group-hover/comparison:text-green-300">
                                <Thermometer className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                                <span className="font-bold text-sm sm:text-base">APRÈS</span>
                              </div>
                              <div className="text-green-400 font-bold text-sm sm:text-base group-hover/comparison:text-green-300">
                                {project.after}
                              </div>
                            </div>
                            <div className="h-2 bg-gradient-to-r from-green-500 to-green-400 rounded-full group-hover/comparison:from-green-600 group-hover/comparison:to-green-500 transition-all duration-300" />
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                          <Card className="bg-black/40 border-gray-800 hover:border-green-500/50 hover:bg-black/60 transition-all duration-300 group/card">
                            <CardContent className="pt-5 pb-4">
                              <div className="text-2xl sm:text-3xl font-bold text-green-500 mb-1 group-hover/card:scale-110 transition-transform duration-300">
                                {project.savings}
                              </div>
                              <div className="text-gray-400 text-xs sm:text-sm">Économies</div>
                            </CardContent>
                          </Card>
                          <Card className="bg-black/40 border-gray-800 hover:border-green-500/50 hover:bg-black/60 transition-all duration-300 group/card">
                            <CardContent className="pt-5 pb-4">
                              <div className="text-2xl sm:text-3xl font-bold text-white mb-1 group-hover/card:scale-110 transition-transform duration-300">
                                {project.duration}
                              </div>
                              <div className="text-gray-400 text-xs sm:text-sm">Durée</div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>

                      {/* Right side - Testimonial */}
                      <div className="relative">
                        <Quote className="absolute top-0 left-0 h-10 w-10 sm:h-12 sm:w-12 text-green-500/20 group-hover:text-green-500/30 transition-colors duration-300" />
                        <div className="pt-8 sm:pt-10">
                          <div className="text-base sm:text-lg italic text-gray-300 mb-4 sm:mb-6 group-hover:text-white transition-colors duration-300">
                            "{project.testimonial}"
                          </div>
                          <div className="font-bold text-white text-sm sm:text-base mb-6">
                            {project.client}
                          </div>
                          
                          {/* Technologies Badges */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {["Isolation", "Pompe à chaleur", "Solaire", "VMC"].map((tech, idx) => (
                              <div 
                                key={idx}
                                className="px-3 py-1.5 bg-white/5 rounded-full text-xs sm:text-sm text-gray-300 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-300"
                              >
                                {tech}
                              </div>
                            ))}
                          </div>

                          <Button className="group/btn w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 sm:py-4 text-sm sm:text-base font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-green-500/20">
                            <span className="flex items-center justify-center gap-2">
                              Voir le projet détaillé
                              <ArrowUpRight className="h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                            </span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows - Mobile & Desktop */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 sm:p-3 rounded-full border border-white/10 hover:border-green-500/50 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
            aria-label="Précédent"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 sm:p-3 rounded-full border border-white/10 hover:border-green-500/50 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
            aria-label="Suivant"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-green-500 w-6 sm:w-8 scale-125"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
                aria-label={`Aller au projet ${index + 1}`}
              />
            ))}
          </div>

          {/* Project counter */}
          <div className="text-center mt-4 text-gray-500 text-sm">
            <span className="text-green-500 font-bold">{currentIndex + 1}</span> / {projects.length}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;