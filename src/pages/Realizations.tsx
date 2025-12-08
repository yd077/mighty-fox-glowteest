import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Home, Building, Users, ArrowUpRight, Thermometer, 
  Zap, Shield, Award, Euro, Calendar, MapPin,
  CheckCircle, Star, TrendingDown, Leaf, BarChart3
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Realizations = () => {
  const caseStudies = [
    {
      id: 1,
      title: "Maison individuelle - Lille",
      type: "Maison",
      client: "Famille Martin",
      location: "Lille (59)",
      year: 2023,
      beforeEnergy: "Classe G",
      afterEnergy: "Classe B",
      energySavings: "-83%",
      costSavings: "2 350€/an",
      duration: "6 mois",
      budget: "45 000€",
      grants: "28 000€",
      technologies: ["Isolation ITE", "PAC air/eau", "VMC double flux", "Solaire thermique"],
      testimonial: "Grâce à France Energy Conseils, notre facture énergétique a été divisée par 4. Un accompagnement exceptionnel du début à la fin.",
      imageColor: "from-blue-900/30 to-emerald-900/30"
    },
    {
      id: 2,
      title: "Copropriété - Paris 15e",
      type: "Copropriété",
      client: "Syndic Le Parc",
      location: "Paris 15e (75)",
      year: 2023,
      beforeEnergy: "Classe F",
      afterEnergy: "Classe C",
      energySavings: "-66%",
      costSavings: "15 000€/an",
      duration: "8 mois",
      budget: "120 000€",
      grants: "75 000€",
      technologies: ["Isolation façade", "Chaudière collective", "Détection fuites", "GTC"],
      testimonial: "La coordination avec les 12 copropriétaires a été parfaite. Des économies substantielles pour tous les résidents.",
      imageColor: "from-purple-900/30 to-pink-900/30"
    },
    {
      id: 3,
      title: "Commerce - Lyon",
      type: "Commerce",
      client: "Boutique Sophie",
      location: "Lyon (69)",
      year: 2024,
      beforeEnergy: "Classe E",
      afterEnergy: "Classe A",
      energySavings: "-86%",
      costSavings: "8 200€/an",
      duration: "4 mois",
      budget: "32 000€",
      grants: "22 000€",
      technologies: ["Isolation toiture", "PAC réversible", "Éclairage LED", "Gestion technique"],
      testimonial: "Investissement rentabilisé en 3 ans grâce aux aides et aux économies réalisées. Excellente expertise.",
      imageColor: "from-amber-900/30 to-orange-900/30"
    },
    {
      id: 4,
      title: "Immeuble collectif - Bordeaux",
      type: "Immeuble",
      client: "Investisseur Groupe",
      location: "Bordeaux (33)",
      year: 2023,
      beforeEnergy: "Classe D",
      afterEnergy: "Classe A+",
      energySavings: "-86%",
      costSavings: "28 000€/an",
      duration: "10 mois",
      budget: "85 000€",
      grants: "52 000€",
      technologies: ["Isolation complète", "PAC géothermique", "Solaire photovoltaïque", "Domotique"],
      testimonial: "Projet complexe mené à bien avec une optimisation maximale des aides publiques. Résultats exceptionnels.",
      imageColor: "from-cyan-900/30 to-blue-900/30"
    },
    {
      id: 5,
      title: "Maison de ville - Marseille",
      type: "Maison",
      client: "M. et Mme Dubois",
      location: "Marseille (13)",
      year: 2024,
      beforeEnergy: "Classe G",
      afterEnergy: "Classe B",
      energySavings: "-78%",
      costSavings: "1 950€/an",
      duration: "5 mois",
      budget: "38 000€",
      grants: "24 000€",
      technologies: ["Isolation murs", "Chauffe-eau thermodynamique", "VMC hygroréglable", "Menuiseries"],
      testimonial: "Un vrai changement de vie ! Notre maison est maintenant confortable toute l'année.",
      imageColor: "from-green-900/30 to-emerald-900/30"
    },
    {
      id: 6,
      title: "Bureaux - Nantes",
      type: "Tertiaire",
      client: "Startup TechNova",
      location: "Nantes (44)",
      year: 2023,
      beforeEnergy: "Classe E",
      afterEnergy: "Classe B",
      energySavings: "-72%",
      costSavings: "12 500€/an",
      duration: "7 mois",
      budget: "68 000€",
      grants: "41 000€",
      technologies: ["Isolation globale", "Climatisation réversible", "Gestion énergie", "Éclairage intelligent"],
      testimonial: "Des économies significatives et une meilleure image pour notre entreprise écoresponsable.",
      imageColor: "from-indigo-900/30 to-violet-900/30"
    }
  ];

  const handleContactRequest = () => {
    showSuccess("Votre demande d'étude de cas a été enregistrée. Un expert vous contactera sous 24h.");
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 pt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
              <Award className="h-5 w-5 text-green-500" />
              <span className="text-green-500 text-sm font-medium">NOS RÉALISATIONS</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Des <span className="text-green-500">résultats</span> concrets et mesurables
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-10 max-w-3xl mx-auto">
              Découvrez comment nous transformons les logements énergivores en habitats performants et économes.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                <div className="text-2xl font-bold text-green-500">2,500+</div>
                <div className="text-gray-400 text-sm">Projets réalisés</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                <div className="text-2xl font-bold text-green-500">-70%</div>
                <div className="text-gray-400 text-sm">Économies moyennes</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                <div className="text-2xl font-bold text-green-500">50M€</div>
                <div className="text-gray-400 text-sm">D'aides obtenues</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                <div className="text-2xl font-bold text-green-500">98%</div>
                <div className="text-gray-400 text-sm">Clients satisfaits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres et Tabs */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-6 mb-8">
              <TabsTrigger value="all">Tous les projets</TabsTrigger>
              <TabsTrigger value="houses">Maisons</TabsTrigger>
              <TabsTrigger value="apartments">Appartements</TabsTrigger>
              <TabsTrigger value="collective">Collectif</TabsTrigger>
              <TabsTrigger value="commercial">Tertiaire</TabsTrigger>
              <TabsTrigger value="completed">Terminés</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {caseStudies.map((project) => (
                  <Card key={project.id} className={`bg-gradient-to-br ${project.imageColor} border-white/10 hover:border-white/20 transition-all duration-500 group hover:scale-[1.02]`}>
                    <CardHeader>
                      <div className="flex justify-between items-start mb-4">
                        <Badge className="bg-white/10 text-white border-white/20">
                          {project.type}
                        </Badge>
                        <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                          {project.year}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-gray-300">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {project.location}
                        </div>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {/* Before/After comparison */}
                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center text-red-400">
                            <Thermometer className="h-4 w-4 mr-2" />
                            <span className="text-sm font-bold">{project.beforeEnergy}</span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-gray-500" />
                          <div className="flex items-center text-green-400">
                            <span className="text-sm font-bold mr-2">{project.afterEnergy}</span>
                            <Thermometer className="h-4 w-4" />
                          </div>
                        </div>
                        <div className="h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full" />
                      </div>
                      
                      {/* Key metrics */}
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="bg-black/30 rounded-lg p-3">
                          <div className="text-2xl font-bold text-green-500">{project.energySavings}</div>
                          <div className="text-xs text-gray-400">Économies énergie</div>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <div className="text-2xl font-bold text-white">{project.costSavings}</div>
                          <div className="text-xs text-gray-400">Économies annuelles</div>
                        </div>
                      </div>
                      
                      {/* Technologies */}
                      <div className="mb-6">
                        <div className="text-sm text-gray-400 mb-2">Technologies utilisées</div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 3).map((tech, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs bg-white/5">
                              {tech}
                            </Badge>
                          ))}
                          {project.technologies.length > 3 && (
                            <Badge variant="outline" className="text-xs bg-white/5">
                              +{project.technologies.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        className="w-full border-white/20 hover:border-green-500 hover:bg-green-500/10 text-white"
                        onClick={handleContactRequest}
                      >
                        Voir l'étude complète
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Detailed Case Study */}
      <section className="py-12 md:py-16 bg-gray-900/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Étude de cas détaillée
              </h2>
              <p className="text-gray-400">
                Plongez dans le détail d'un de nos projets phares
              </p>
            </div>
            
            <Card className="bg-gradient-to-r from-blue-900/20 to-emerald-900/20 border-white/10">
              <CardContent className="p-6 md:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left - Details */}
                  <div>
                    <Badge className="mb-4 bg-blue-500/20 text-blue-500 border-blue-500/30">
                      Projet Phare 2023
                    </Badge>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Rénovation complète d'une maison classe G en classe B
                    </h3>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center">
                          <Home className="h-5 w-5 text-blue-500 mr-3" />
                          <span className="text-white">Maison individuelle 120m²</span>
                        </div>
                        <span className="text-gray-400">Lille</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-white/5 rounded-lg">
                          <div className="text-3xl font-bold text-red-500 mb-1">450</div>
                          <div className="text-gray-400 text-sm">kWh/m²/an (avant)</div>
                        </div>
                        <div className="p-3 bg-white/5 rounded-lg">
                          <div className="text-3xl font-bold text-green-500 mb-1">75</div>
                          <div className="text-gray-400 text-sm">kWh/m²/an (après)</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Timeline */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-white">Phasage du projet</h4>
                        <Badge className="bg-green-500/20 text-green-500">6 mois</Badge>
                      </div>
                      <div className="space-y-3">
                        {[
                          { phase: "Diagnostic et audit", duration: "2 semaines" },
                          { phase: "Montage des aides", duration: "3 semaines" },
                          { phase: "Travaux isolation", duration: "8 semaines" },
                          { phase: "Installation équipements", duration: "6 semaines" },
                          { phase: "Contrôle et réception", duration: "1 semaine" }
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                            <div className="flex items-center">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                              <span className="text-white">{item.phase}</span>
                            </div>
                            <span className="text-gray-400">{item.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Right - Financial */}
                  <div>
                    <h4 className="font-bold text-white mb-4 text-lg">Financement et aides</h4>
                    
                    <div className="space-y-4 mb-6">
                      <div className="p-4 bg-black/30 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white">Budget total</span>
                          <span className="text-2xl font-bold text-white">45 000€</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-500 to-green-500" style={{ width: '100%' }} />
                        </div>
                      </div>
                      
                      <div className="p-4 bg-black/30 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white">Aides obtenues</span>
                          <span className="text-2xl font-bold text-green-500">28 000€</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500" style={{ width: '62%' }} />
                        </div>
                        <div className="text-sm text-gray-400 mt-2">62% du budget financé par les aides</div>
                      </div>
                      
                      <div className="p-4 bg-black/30 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white">Reste à charge</span>
                          <span className="text-2xl font-bold text-blue-500">17 000€</span>
                        </div>
                        <div className="text-sm text-gray-400">Amorti en 7 ans grâce aux économies</div>
                      </div>
                    </div>
                    
                    {/* ROI */}
                    <div className="p-4 bg-gradient-to-r from-green-900/30 to-emerald-900/20 border border-green-500/30 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <TrendingDown className="h-5 w-5 text-green-500 mr-2" />
                          <span className="font-bold text-white">Retour sur investissement</span>
                        </div>
                        <span className="text-2xl font-bold text-green-500">7 ans</span>
                      </div>
                      <div className="text-sm text-gray-300">
                        Grâce aux économies de 2 350€ par an, l'investissement est rentabilisé rapidement
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6"
                      onClick={handleContactRequest}
                    >
                      Obtenir une étude similaire
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ils nous ont fait <span className="text-green-500">confiance</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Découvrez les témoignages de nos clients satisfaits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Marie D.",
                project: "Maison Lille",
                text: "Un accompagnement exceptionnel du début à la fin. Notre facture a été divisée par 4 !",
                rating: 5
              },
              {
                name: "Pierre L.",
                project: "Copropriété Paris",
                text: "La coordination avec les 12 copropriétaires a été parfaite. Des économies pour tous.",
                rating: 5
              },
              {
                name: "Sophie M.",
                project: "Commerce Lyon",
                text: "Investissement rentabilisé en 3 ans grâce à l'expertise de France Energy Conseils.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="bg-white/5 border-white/10 hover:border-green-500/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.project}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-8 bg-gradient-to-br from-green-900/20 to-emerald-900/10 rounded-2xl border border-green-500/30">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Votre projet de rénovation
              </h3>
              
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Comme nos 2,500 clients, obtenez des résultats concrets et des économies significatives.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold"
                  onClick={handleContactRequest}
                >
                  Demander un audit gratuit
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-2 border-white/20 hover:border-white hover:bg-white/5 text-white px-8 py-6 text-lg font-semibold"
                >
                  Voir plus de réalisations
                </Button>
              </div>
              
              <div className="mt-6 text-sm text-gray-400">
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Étude personnalisée
                  </span>
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Optimisation des aides
                  </span>
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Garantie de résultats
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Realizations;