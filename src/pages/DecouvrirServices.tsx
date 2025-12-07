import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Thermometer, 
  Home, 
  Shield, 
  Users, 
  CheckCircle, 
  ArrowRight,
  TrendingUp,
  FileText,
  Building,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Sun,
  Target,
  Phone,
  MessageSquare,
  Award,
  Star,
  Clock
} from "lucide-react";
import { showSuccess } from "@/utils/toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const DecouvrirServices = () => {
  const services = [
    {
      title: "Audit Énergétique RGE",
      description: "Analyse complète de la performance énergétique de votre logement",
      icon: <Thermometer className="h-10 w-10" />,
      color: "from-blue-500/20 to-cyan-500/20",
      points: [
        "Analyse complète du bâti",
        "Étude thermique réglementaire",
        "Préconisations chiffrées",
        "Scénarios d'économie d'énergie",
        "Rapport détaillé RGE"
      ],
      cta: "Demander mon audit"
    },
    {
      title: "Rénovation Globale",
      description: "Accompagnement de A à Z dans vos travaux de rénovation énergétique",
      icon: <Home className="h-10 w-10" />,
      color: "from-green-500/20 to-emerald-600/20",
      points: [
        "Isolation (murs, toit, sol)",
        "Système de chauffage performant",
        "Ventilation double flux",
        "Fenêtres à haut rendement",
        "Énergies renouvelables"
      ],
      cta: "Je lance mon projet",
      badge: "Jusqu'à 80% d'aides publiques"
    },
    {
      title: "AMO - Assistance à Maîtrise d'Ouvrage",
      description: "Accompagnement administratif et technique pour maximiser vos aides",
      icon: <Shield className="h-10 w-10" />,
      color: "from-purple-500/20 to-pink-600/20",
      points: [
        "Montage des dossiers d'aides",
        "Sélection d'entreprises RGE",
        "Suivi de chantier",
        "Contrôle qualité",
        "Réception des travaux"
      ],
      cta: "Être accompagné"
    }
  ];

  const travauxOptions = [
    { label: "Isolation", icon: <Building className="h-6 w-6" />, description: "Murs, combles, planchers" },
    { label: "Chauffage", icon: <Thermometer className="h-6 w-6" />, description: "PAC, poêle à granulés" },
    { label: "Ventilation", icon: <Wind className="h-6 w-6" />, description: "VMC double flux" },
    { label: "Menuiseries", icon: <Wrench className="h-6 w-6" />, description: "Fenêtres et portes" },
    { label: "Solaire", icon: <Sun className="h-6 w-6" />, description: "Photovoltaïque et thermique" },
    { label: "Eau chaude", icon: <Droplets className="h-6 w-6" />, description: "Ballon thermodynamique" }
  ];

  const certifications = [
    { name: "RGE Qualibat", icon: <Award className="h-8 w-8" /> },
    { name: "QualiPAC", icon: <Zap className="h-8 w-8" /> },
    { name: "Qualisol", icon: <Sun className="h-8 w-8" /> },
    { name: "QualiBOIS", icon: <Building className="h-8 w-8" /> },
    { name: "OPQIBI", icon: <Star className="h-8 w-8" /> }
  ];

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 mb-16 fade-up">
          <div className="text-center max-w-4xl mx-auto">
            {/* Ligne tricolore */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-1 bg-blue-600 mx-1"></div>
              <div className="w-12 h-1 bg-white mx-1"></div>
              <div className="w-12 h-1 bg-red-600 mx-1"></div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Des services complets pour votre{" "}
              <span className="text-green-500">transition énergétique</span>
            </h1>
            
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Expertise RGE, accompagnement global et résultats mesurables.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => showSuccess("Un expert vous contactera pour votre audit !")}
              >
                <span className="flex items-center gap-2">
                  Demander mon audit gratuit
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                <Phone className="h-5 w-5 mr-2" />
                01 23 45 67 89
              </Button>
            </div>
          </div>
        </section>

        {/* Service 1: Audit Énergétique */}
        <section className="container mx-auto px-4 sm:px-6 mb-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center bg-gradient-to-br from-blue-900/10 to-gray-900/50 rounded-2xl p-6 sm:p-8 border border-white/10">
            {/* Left side - Illustration */}
            <div className="relative">
              <div className="relative h-64 sm:h-80 md:h-96 bg-gradient-to-br from-gray-900 to-blue-900/30 rounded-xl overflow-hidden">
                {/* House visualization */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative w-48 h-40 sm:w-56 sm:h-48 md:w-64 md:h-56 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-2xl">
                    {/* Roof */}
                    <div className="absolute -top-4 sm:-top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[60px] sm:border-l-[70px] border-r-[60px] sm:border-r-[70px] border-b-[32px] sm:border-b-[40px] border-l-transparent border-r-transparent border-b-blue-500" />
                    
                    {/* Heat visualization */}
                    <div className="absolute inset-0">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 rounded-full bg-red-500 animate-pulse"
                          style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 2}s`
                          }}
                        />
                      ))}
                    </div>
                    
                    {/* Windows */}
                    <div className="absolute top-8 left-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded" />
                    <div className="absolute top-8 right-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded" />
                    <div className="absolute bottom-8 left-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded" />
                    <div className="absolute bottom-8 right-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded" />
                  </div>
                </div>
                
                {/* Thermometer */}
                <div className="absolute bottom-8 left-8">
                  <div className="relative">
                    <div className="w-3 h-24 bg-gradient-to-t from-red-500 via-yellow-500 to-green-500 rounded-full" />
                    <div className="absolute -top-2 -right-8">
                      <Thermometer className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-4">
                <span className="text-blue-400 text-sm font-medium">SERVICE 1</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Audit Énergétique{" "}
                <span className="text-green-500">RGE</span>
              </h2>
              
              <p className="text-gray-400 mb-6">
                Une analyse approfondie pour identifier les déperditions énergétiques et établir un plan de rénovation optimisé.
              </p>
              
              <div className="space-y-3 mb-8">
                {services[0].points.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{point}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white"
                onClick={() => showSuccess("Audit demandé ! Un expert vous contactera.")}
              >
                <span className="flex items-center gap-2">
                  {services[0].cta}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Button>
            </div>
          </div>
        </section>

        {/* Service 2: Rénovation Globale */}
        <section className="container mx-auto px-4 sm:px-6 mb-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center bg-gradient-to-br from-green-900/10 to-gray-900/50 rounded-2xl p-6 sm:p-8 border border-white/10">
            {/* Left side - Content */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4">
                <span className="text-green-400 text-sm font-medium">SERVICE 2</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Rénovation{" "}
                <span className="text-green-500">Globale</span>
              </h2>
              
              <p className="text-gray-400 mb-6">
                De la conception à la réalisation, nous vous accompagnons dans tous vos travaux pour une rénovation performante et durable.
              </p>
              
              {/* Before/After Comparison */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <div className="text-red-400 font-bold">AVANT</div>
                  <div className="text-green-400 font-bold">APRÈS</div>
                </div>
                <div className="h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full mb-2" />
                <div className="flex justify-between text-sm text-gray-400">
                  <div>Facture : 280€/mois</div>
                  <div>Facture : 45€/mois</div>
                </div>
              </div>
              
              <div className="space-y-3 mb-8">
                {services[1].points.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{point}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                  onClick={() => showSuccess("Projet de rénovation lancé ! Un expert vous contactera.")}
                >
                  <span className="flex items-center gap-2">
                    {services[1].cta}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
                
                {services[1].badge && (
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-none px-4 py-2 text-sm font-bold">
                    {services[1].badge}
                  </Badge>
                )}
              </div>
            </div>

            {/* Right side - Works visualization */}
            <div className="order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-4">
                {travauxOptions.map((travail, index) => (
                  <Card 
                    key={index}
                    className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:scale-[1.02] group"
                  >
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                          {travail.icon}
                        </div>
                        <div className="font-bold text-white text-sm sm:text-base">
                          {travail.label}
                        </div>
                      </div>
                      <div className="text-gray-400 text-xs sm:text-sm">
                        {travail.description}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service 3: AMO */}
        <section className="container mx-auto px-4 sm:px-6 mb-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center bg-gradient-to-br from-purple-900/10 to-gray-900/50 rounded-2xl p-6 sm:p-8 border border-white/10">
            {/* Left side - Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-4">
                <span className="text-purple-400 text-sm font-medium">SERVICE 3</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                AMO -{" "}
                <span className="text-green-500">Accompagnement sur mesure</span>
              </h2>
              
              <p className="text-gray-400 mb-6">
                Notre assistance à maîtrise d'ouvrage vous garantit une optimisation maximale de vos aides et une réalisation de qualité.
              </p>
              
              <div className="space-y-3 mb-8">
                {services[2].points.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{point}</span>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { label: "Dossiers optimisés", value: "100%" },
                  { label: "Entreprises RGE", value: "50+" },
                  { label: "Aides obtenues", value: "50M€" },
                  { label: "Clients satisfaits", value: "95%" }
                ].map((stat, index) => (
                  <div key={index} className="bg-black/40 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <Button 
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
                onClick={() => showSuccess("Accompagnement demandé ! Un expert vous contactera.")}
              >
                <span className="flex items-center gap-2">
                  {services[2].cta}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Button>
            </div>

            {/* Right side - Documents visualization */}
            <div className="relative">
              <div className="relative h-64 sm:h-80 md:h-96 bg-gradient-to-br from-gray-900 to-purple-900/30 rounded-xl overflow-hidden p-8">
                {/* Document stack */}
                <div className="relative">
                  {[0, 1, 2].map((i) => (
                    <div 
                      key={i}
                      className="absolute bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 shadow-2xl border border-gray-700"
                      style={{
                        transform: `rotate(${i * 3}deg) translateY(${i * 10}px)`,
                        width: `calc(100% - ${i * 20}px)`,
                        marginLeft: `${i * 10}px`
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <FileText className="h-6 w-6 text-green-500" />
                        <div>
                          <div className="font-bold text-white">Dossier n°{i + 1}</div>
                          <div className="text-gray-400 text-sm">Aide financière</div>
                        </div>
                      </div>
                      <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full" />
                    </div>
                  ))}
                </div>
                
                {/* Checklist */}
                <div className="absolute bottom-8 right-8 bg-black/80 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-green-500" />
                    <div className="text-white font-bold">Checklist</div>
                  </div>
                  <div className="space-y-1">
                    {["MaPrimeRénov' ✓", "CEE ✓", "Éco-PTZ ✓", "Aides locales ✓"].map((item, idx) => (
                      <div key={idx} className="text-gray-300 text-sm flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reassurance Section */}
        <section className="container mx-auto px-4 sm:px-6 mb-16">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border border-white/10">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Une expertise{" "}
                <span className="text-green-500">reconnue et certifiée</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Nos certifications garantissent la qualité de nos prestations et votre éligibilité aux aides.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-6 mb-8">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-gray-900/50 to-black/50 p-4 sm:p-6 rounded-xl border border-white/10 hover:border-green-500/50 transition-all duration-300 hover:scale-[1.02] group"
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="text-green-500 group-hover:scale-110 transition-transform duration-300">
                      {cert.icon}
                    </div>
                    <div className="text-white font-medium text-sm">{cert.name}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: <Users className="h-8 w-8" />, title: "Équipe d'experts", description: "15 experts RGE à votre service" },
                { icon: <Clock className="h-8 w-8" />, title: "Accompagnement", description: "Suivi personnalisé de A à Z" },
                { icon: <TrendingUp className="h-8 w-8" />, title: "Résultats garantés", description: "Économies d'énergie contractuelles" }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="p-3 bg-green-500/10 rounded-lg text-green-500">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">{item.title}</div>
                    <div className="text-gray-400 text-sm">{item.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="container mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/10 rounded-2xl p-8 border border-green-500/30 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Prêt à lancer votre projet de rénovation ?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Bénéficiez de notre expertise et maximisez vos aides pour une transition énergétique réussie.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => showSuccess("Projet lancé ! Un expert vous contactera sous 24h.")}
              >
                <span className="flex items-center justify-center gap-3">
                  <ArrowRight className="h-5 w-5" />
                  Je lance mon projet
                </span>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => showSuccess("Un expert vous rappellera sous 24h !")}
              >
                <span className="flex items-center justify-center gap-3">
                  <Phone className="h-5 w-5" />
                  Être rappelé
                </span>
              </Button>
            </div>
            
            <p className="text-gray-500 text-sm mt-6">
              Audit gratuit • Devis sous 48h • Accompagnement personnalisé
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DecouvrirServices;