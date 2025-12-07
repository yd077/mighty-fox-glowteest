import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Thermometer, Zap, BarChart, CheckCircle, ArrowRight, 
  Shield, Award, Users, Clock, Target, Building2,
  Home, TrendingUp, Star, ChevronRight, Sparkles, Calculator
} from "lucide-react";
import { showSuccess } from "@/utils/toast";
import { useNavigate } from "react-router-dom";

const DiscoverServices = () => {
  const navigate = useNavigate();

  const handleAuditRequest = () => {
    showSuccess("Votre demande d'audit a été enregistrée. Un expert vous contactera sous 24h.");
  };

  const handleProjectStart = () => {
    navigate("/simuler-aides");
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Ligne tricolore */}
            <div className="flex justify-center mb-6 md:mb-8">
              <div className="w-10 h-1 sm:w-12 md:w-16 h-1 bg-blue-600 mx-1"></div>
              <div className="w-10 h-1 sm:w-12 md:w-16 h-1 bg-white mx-1"></div>
              <div className="w-10 h-1 sm:w-12 md:w-16 h-1 bg-red-600 mx-1"></div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Des services complets pour votre transition énergétique
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-10 max-w-3xl mx-auto">
              Expertise RGE, accompagnement global et résultats mesurables.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1 - Audit Énergétique */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <Card className="bg-gradient-to-r from-gray-900/50 to-gray-800/30 border-gray-800 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <Thermometer className="h-6 w-6 text-green-500" />
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                    EXPERTISE RGE
                  </Badge>
                </div>
                
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Audit Énergétique RGE
                </h2>
                
                <p className="text-gray-400 mb-6">
                  Notre diagnostic complet analyse chaque aspect de votre logement pour établir un plan de rénovation optimisé.
                </p>
                
                <div className="space-y-4 mb-8">
                  {[
                    "Analyse complète du bâti et des systèmes",
                    "Étude thermique réglementaire",
                    "Préconisations chiffrées et personnalisées",
                    "Scénarios d'économie d'énergie détaillés",
                    "Plan de financement avec aides optimisées"
                  ].map((point, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={handleAuditRequest}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/20"
                >
                  <span className="flex items-center gap-2">
                    Demander mon audit
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Button>
              </div>
              
              {/* Visualization */}
              <div className="relative min-h-[300px] md:min-h-[400px] bg-gradient-to-br from-green-900/20 to-emerald-900/10">
                {/* 3D House Visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    {/* House */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg">
                      {/* Roof */}
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[60px] border-r-[60px] border-b-[40px] border-l-transparent border-r-transparent border-b-green-500" />
                      
                      {/* Windows */}
                      <div className="absolute top-4 left-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded" />
                      <div className="absolute top-4 right-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded" />
                      
                      {/* Door */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-12 bg-gradient-to-b from-emerald-600 to-emerald-800 rounded-t-lg" />
                    </div>
                    
                    {/* Energy waves */}
                    {[0, 1, 2].map((ring) => (
                      <div
                        key={ring}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-green-500/30 rounded-full animate-pulse"
                        style={{
                          width: `${160 + ring * 80}px`,
                          height: `${160 + ring * 80}px`,
                          animationDelay: `${ring * 300}ms`
                        }}
                      />
                    ))}
                    
                    {/* Energy savings badge */}
                    <div className="absolute -top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full font-bold animate-pulse">
                      -70%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Section 2 - Rénovation Globale */}
      <section className="py-12 md:py-16 bg-gray-900/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Before/After Comparison */}
            <div className="space-y-6">
              <div className="relative">
                <div className="absolute -top-4 -left-4 z-10">
                  <Badge className="bg-red-500/10 text-red-500 border-red-500/20">
                    AVANT
                  </Badge>
                </div>
                <Card className="bg-gradient-to-br from-red-900/20 to-orange-900/10 border-red-500/20">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="h-5 w-5 text-red-500" />
                        <span className="font-bold text-red-500">Classe G</span>
                      </div>
                      <div className="text-2xl font-bold text-white">450 kWh/m²/an</div>
                      <div className="text-gray-400">Facture estimée : 2 800€/an</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="relative">
                <div className="absolute -top-4 -left-4 z-10">
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                    APRÈS
                  </Badge>
                </div>
                <Card className="bg-gradient-to-br from-green-900/20 to-emerald-900/10 border-green-500/20">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="h-5 w-5 text-green-500" />
                        <span className="font-bold text-green-500">Classe B</span>
                      </div>
                      <div className="text-2xl font-bold text-white">75 kWh/m²/an</div>
                      <div className="text-gray-400">Facture estimée : 450€/an</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">Économies annuelles</span>
                  <span className="text-2xl font-bold text-green-500">2 350€</span>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-6 w-6 text-yellow-500" />
                <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                  RÉNOVATION GLOBALE
                </Badge>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Rénovation complète et performante
              </h2>
              
              <p className="text-gray-400 mb-6">
                De la conception à la réalisation, nous assurons une coordination complète de vos travaux de rénovation énergétique.
              </p>
              
              <div className="space-y-4 mb-6">
                {[
                  "Isolation des murs, toiture et sols",
                  "Installation de système de chauffage performant",
                  "Mise en place de ventilation mécanique contrôlée",
                  "Remplacement des menuiseries",
                  "Installation d'énergies renouvelables"
                ].map((travail, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-300">{travail}</span>
                  </div>
                ))}
              </div>
              
              <div className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-lg mb-6">
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-green-500" />
                  <span className="font-bold text-white">Jusqu'à 80% d'aides publiques</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">
                  Cumul des aides possibles pour votre projet de rénovation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 - AMO */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <Card className="bg-gradient-to-r from-purple-900/20 to-pink-900/10 border-purple-500/20">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Icon and Title */}
              <div className="p-6 md:p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-6">
                  <BarChart className="h-8 w-8 text-white" />
                </div>
                
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Assistance à Maîtrise d'Ouvrage
                </h2>
                
                <p className="text-gray-400 mb-6">
                  Nous vous accompagnons dans toutes les démarches administratives et techniques pour garantir la réussite de votre projet.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: <Shield className="h-5 w-5" />, text: "Montage des dossiers d'aides" },
                    { icon: <Users className="h-5 w-5" />, text: "Sélection d'entreprises RGE" },
                    { icon: <Clock className="h-5 w-5" />, text: "Suivi de chantier" },
                    { icon: <Target className="h-5 w-5" />, text: "Garantie de résultats" },
                  ].map((avantage, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                      <div className="text-purple-500">{avantage.icon}</div>
                      <span className="text-gray-300 text-sm">{avantage.text}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Stats and Process */}
              <div className="p-6 md:p-8">
                <div className="space-y-6">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-3xl font-bold text-purple-500 mb-2">+50M€</div>
                    <div className="text-gray-400">d'aides obtenues pour nos clients</div>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-3xl font-bold text-green-500 mb-2">98%</div>
                    <div className="text-gray-400">de dossiers acceptés du premier coup</div>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-3xl font-bold text-pink-500 mb-2">15j</div>
                    <div className="text-gray-400">délai moyen d'obtention des aides</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Bloc réassurance */}
      <section className="py-12 md:py-16 bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Une expertise reconnue et certifiée
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Nos certifications garantissent la qualité et la fiabilité de nos prestations
            </p>
          </div>
          
          {/* Certifications Logos */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12">
            {[
              { name: "RGE Qualibat", color: "from-blue-500 to-cyan-500" },
              { name: "France Rénov'", color: "from-red-500 to-pink-500" },
              { name: "MaPrimeRénov'", color: "from-green-500 to-emerald-500" },
              { name: "OPQIBI", color: "from-purple-500 to-pink-500" },
            ].map((cert, index) => (
              <div 
                key={index}
                className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-green-500/50 hover:scale-105 transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${cert.color} rounded-lg flex items-center justify-center mb-3`}>
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-white font-medium text-sm">{cert.name}</span>
              </div>
            ))}
          </div>
          
          {/* CTA Final */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="p-8 bg-gradient-to-br from-green-900/20 to-emerald-900/10 rounded-2xl border border-green-500/30">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Prêt à lancer votre projet ?
              </h3>
              
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Commencez par simuler vos aides gratuitement, puis laissez-nous vous accompagner dans chaque étape de votre transition énergétique.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={handleProjectStart}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/20"
                >
                  <span className="flex items-center gap-2">
                    Simuler mes aides
                    <Calculator className="h-5 w-5" />
                  </span>
                </Button>
                
                <Button 
                  onClick={handleAuditRequest}
                  variant="outline"
                  className="border-2 border-white/20 hover:border-white hover:bg-white/5 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                >
                  <span className="flex items-center gap-2">
                    Parler à un expert
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Button>
              </div>
              
              <div className="mt-6 text-sm text-gray-400">
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Audit gratuit
                  </span>
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Accompagnement personnalisé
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

export default DiscoverServices;