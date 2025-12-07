import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight,
  ChevronRight,
  Calculator,
  Shield,
  MapPin,
  Award,
  Phone,
  MessageSquare
} from "lucide-react";
import { showSuccess } from "@/utils/toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SimulerAides = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    logementType: "",
    constructionYear: "",
    revenus: "",
    foyerComposition: "",
    travauxEnvisages: [] as string[]
  });

  const steps = [
    { label: "Type de logement", icon: <Home className="h-5 w-5" /> },
    { label: "Année de construction", icon: <Calendar className="h-5 w-5" /> },
    { label: "Revenus du foyer", icon: <DollarSign className="h-5 w-5" /> },
    { label: "Composition du foyer", icon: <Users className="h-5 w-5" /> },
    { label: "Travaux envisagés", icon: <TrendingUp className="h-5 w-5" /> }
  ];

  const logementTypes = [
    { value: "maison", label: "Maison individuelle", icon: "🏠" },
    { value: "appartement", label: "Appartement", icon: "🏢" },
    { value: "copropriete", label: "Copropriété", icon: "🏘️" },
    { value: "commerce", label: "Local commercial", icon: "🏪" }
  ];

  const constructionYears = [
    { value: "avant-1948", label: "Avant 1948", color: "bg-red-500" },
    { value: "1949-1974", label: "1949 - 1974", color: "bg-orange-500" },
    { value: "1975-1990", label: "1975 - 1990", color: "bg-yellow-500" },
    { value: "1991-2005", label: "1991 - 2005", color: "bg-green-400" },
    { value: "apres-2005", label: "Après 2005", color: "bg-green-500" }
  ];

  const revenusCategories = [
    { value: "modeste", label: "Ménage modeste", badge: "Bleu", color: "bg-blue-500" },
    { value: "intermediaire", label: "Revenus intermédiaires", badge: "Jaune", color: "bg-yellow-500" },
    { value: "confortable", label: "Ménage confortable", badge: "Violet", color: "bg-purple-500" },
    { value: "eleve", label: "Revenus élevés", badge: "Rose", color: "bg-pink-500" }
  ];

  const foyerCompositions = [
    { value: "celibataire", label: "Personne seule", icon: "👤" },
    { value: "couple", label: "Couple sans enfant", icon: "👫" },
    { value: "couple-enfants", label: "Couple avec enfant(s)", icon: "👨‍👩‍👧‍👦" },
    { value: "monoparental", label: "Famille monoparentale", icon: "👩‍👧‍👦" }
  ];

  const travauxOptions = [
    { value: "isolation", label: "Isolation (murs, toit, sol)", icon: "🧱" },
    { value: "chauffage", label: "Chauffage / PAC", icon: "🔥" },
    { value: "fenetres", label: "Fenêtres / portes", icon: "🪟" },
    { value: "ventilation", label: "Ventilation / VMC", icon: "💨" },
    { value: "solaire", label: "Pan. solaire / photovoltaïque", icon: "☀️" },
    { value: "ballon", label: "Ballon thermodynamique", icon: "💧" }
  ];

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateAides();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateAides = () => {
    // Simulation de calcul d'aides (logique simplifiée)
    showSuccess("Votre simulation a été calculée !");
  };

  const progressPercentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 mb-12 fade-up">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
              <Calculator className="h-4 w-4 text-green-500" />
              <span className="text-green-500 text-sm font-medium">SIMULATEUR D'AIDES</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Calculez immédiatement les{" "}
              <span className="text-green-500">aides auxquelles vous avez droit</span>
            </h1>
            
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Une simulation fiable basée sur les dispositifs officiels : MaPrimeRénov', CEE et aides locales.
            </p>
            
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => setCurrentStep(0)}
            >
              <span className="flex items-center gap-2">
                Commencer la simulation
                <ArrowRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </section>

        {/* Explanation Cards */}
        <section className="container mx-auto px-4 sm:px-6 mb-16 fade-up">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
            Les <span className="text-green-500">aides</span> disponibles
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "MaPrimeRénov'",
                description: "Aide de l'État pour financer vos travaux de rénovation énergétique",
                icon: <Award className="h-8 w-8 text-blue-500" />,
                color: "from-blue-500/20 to-blue-600/20"
              },
              {
                title: "CEE",
                description: "Certificats d'Économies d'Énergie, primes des fournisseurs d'énergie",
                icon: <Shield className="h-8 w-8 text-green-500" />,
                color: "from-green-500/20 to-emerald-600/20"
              },
              {
                title: "Aides Locales",
                description: "Subventions complémentaires de votre région ou commune",
                icon: <MapPin className="h-8 w-8 text-purple-500" />,
                color: "from-purple-500/20 to-pink-600/20"
              }
            ].map((aide, index) => (
              <Card 
                key={index}
                className={`bg-gradient-to-br ${aide.color} border border-white/10 hover:border-green-500/50 transition-all duration-300 group hover:scale-[1.02]`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                      {aide.icon}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Éligible
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-white">
                    {aide.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    {aide.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Simulator Section */}
        <section className="container mx-auto px-4 sm:px-6 mb-20">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 sm:p-8 border border-gray-800">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">
                  Étape {currentStep + 1} sur {steps.length}
                </h3>
                <span className="text-green-500 font-bold">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress 
                value={progressPercentage} 
                className="h-2 bg-gray-800"
                indicatorClassName="gradient-energy"
              />
              
              {/* Step Indicators */}
              <div className="flex justify-between mt-6">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center ${index <= currentStep ? 'text-green-500' : 'text-gray-500'}`}
                  >
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                      index <= currentStep 
                        ? 'bg-green-500 text-white scale-110' 
                        : 'bg-gray-800'
                    }`}>
                      {step.icon}
                    </div>
                    <span className="text-xs sm:text-sm text-center hidden sm:block">
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="mb-8">
              {currentStep === 0 && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Quel est votre type de logement ?
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {logementTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setFormData({...formData, logementType: type.value})}
                        className={`p-6 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 ${
                          formData.logementType === type.value
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                        }`}
                      >
                        <span className="text-2xl">{type.icon}</span>
                        <span className="text-white font-medium text-sm sm:text-base">
                          {type.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Quelle est l'année de construction ?
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {constructionYears.map((year) => (
                      <button
                        key={year.value}
                        onClick={() => setFormData({...formData, constructionYear: year.value})}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-2 ${
                          formData.constructionYear === year.value
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full ${year.color}`} />
                        <span className="text-white font-medium text-sm text-center">
                          {year.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Quel est votre profil de revenus ?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {revenusCategories.map((categorie) => (
                      <button
                        key={categorie.value}
                        onClick={() => setFormData({...formData, revenus: categorie.value})}
                        className={`p-6 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 ${
                          formData.revenus === categorie.value
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${categorie.color} text-white font-bold`}>
                          {categorie.badge.charAt(0)}
                        </div>
                        <span className="text-white font-medium text-center">
                          {categorie.label}
                        </span>
                        <Badge variant="outline" className={`${categorie.color.replace('bg-', 'text-')}`}>
                          {categorie.badge}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Composition de votre foyer
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {foyerCompositions.map((foyer) => (
                      <button
                        key={foyer.value}
                        onClick={() => setFormData({...formData, foyerComposition: foyer.value})}
                        className={`p-6 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 ${
                          formData.foyerComposition === foyer.value
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                        }`}
                      >
                        <span className="text-3xl">{foyer.icon}</span>
                        <span className="text-white font-medium text-center">
                          {foyer.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Quels travaux envisagez-vous ?
                  </h4>
                  <p className="text-gray-400 mb-6">Sélectionnez une ou plusieurs options</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {travauxOptions.map((travail) => (
                      <button
                        key={travail.value}
                        onClick={() => {
                          const updated = formData.travauxEnvisages.includes(travail.value)
                            ? formData.travauxEnvisages.filter(t => t !== travail.value)
                            : [...formData.travauxEnvisages, travail.value];
                          setFormData({...formData, travauxEnvisages: updated});
                        }}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 ${
                          formData.travauxEnvisages.includes(travail.value)
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                        }`}
                      >
                        <span className="text-2xl">{travail.icon}</span>
                        <span className="text-white font-medium text-sm text-left flex-1">
                          {travail.label}
                        </span>
                        {formData.travauxEnvisages.includes(travail.value) && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevStep}
                disabled={currentStep === 0}
                className="border-gray-700 text-gray-400 hover:text-white"
              >
                Retour
              </Button>
              
              <Button
                onClick={handleNextStep}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                {currentStep === steps.length - 1 ? (
                  <span className="flex items-center gap-2">
                    Calculer mes aides
                    <Calculator className="h-4 w-4" />
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Continuer
                    <ChevronRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </div>
          </div>
        </section>

        {/* Results Section (Example) */}
        {currentStep === steps.length && (
          <section className="container mx-auto px-4 sm:px-6 mb-16 fade-up">
            <div className="bg-gradient-to-br from-gray-900 to-emerald-900/20 rounded-2xl p-8 border border-green-500/30">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Votre estimation personnalisée
                </h2>
                <p className="text-gray-400">
                  Basée sur les informations que vous avez fournies
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: "MaPrimeRénov'", amount: "4 200€", color: "bg-blue-500" },
                  { label: "Prime CEE", amount: "1 800€", color: "bg-green-500" },
                  { label: "Aides locales", amount: "1 000€", color: "bg-purple-500" }
                ].map((aide, index) => (
                  <div key={index} className="bg-black/40 p-6 rounded-xl border border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-gray-400">{aide.label}</div>
                      <div className={`w-3 h-3 rounded-full ${aide.color}`} />
                    </div>
                    <div className="text-3xl font-bold text-white">{aide.amount}</div>
                  </div>
                ))}
              </div>

              <div className="text-center p-6 bg-black/30 rounded-xl mb-8">
                <div className="text-2xl font-bold text-green-500 mb-2">
                  Total estimé : 7 000€
                </div>
                <p className="text-gray-400">
                  Ces montants sont donnés à titre indicatif. Un expert vous confirmera l'éligibilité.
                </p>
              </div>

              <div className="text-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
                  onClick={() => showSuccess("Un expert vous rappellera sous 24h !")}
                >
                  <span className="flex items-center justify-center gap-3">
                    <Phone className="h-5 w-5" />
                    Confirmer mon audit énergétique
                  </span>
                </Button>
                <p className="text-gray-500 text-sm mt-4">
                  Un expert vous rappelle sous 24h pour valider votre éligibilité et maximiser vos aides.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="container mx-auto px-4 sm:px-6 text-center fade-up">
          <h3 className="text-2xl font-bold text-white mb-4">
            Besoin d'un accompagnement personnalisé ?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Nos experts RGE sont à votre écoute pour étudier votre projet et optimiser vos aides.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white"
              onClick={() => showSuccess("Un expert vous contactera par téléphone !")}
            >
              <Phone className="h-4 w-4 mr-2" />
              01 23 45 67 89
            </Button>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              onClick={() => showSuccess("Message envoyé ! Un expert vous répondra rapidement.")}
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Discuter avec un expert
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SimulerAides;