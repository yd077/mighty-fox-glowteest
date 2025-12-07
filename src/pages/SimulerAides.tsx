import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Home, Building, Users, Calendar, Euro, MapPin, 
  CheckCircle, ArrowRight, ChevronRight, Calculator,
  Thermometer, Zap, Shield, Award, Sparkles, Building2
} from "lucide-react";
import { showSuccess } from "@/utils/toast";
import { useNavigate } from "react-router-dom";

const SimulerAides = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    logementType: "",
    anneeConstruction: "",
    revenus: "",
    compositionFoyer: "",
    travaux: [] as string[]
  });
  
  const [estimation, setEstimation] = useState({
    maPrimeRenov: 0,
    cee: 0,
    aidesLocales: 0,
    total: 0,
    profilRevenu: ""
  });

  const steps = [
    { label: "Type de logement", icon: <Home className="h-5 w-5" /> },
    { label: "Année de construction", icon: <Calendar className="h-5 w-5" /> },
    { label: "Revenus du foyer", icon: <Euro className="h-5 w-5" /> },
    { label: "Composition du foyer", icon: <Users className="h-5 w-5" /> },
    { label: "Travaux envisagés", icon: <Building2 className="h-5 w-5" /> },
  ];

  const logementTypes = [
    { value: "maison", label: "Maison individuelle", icon: <Home className="h-5 w-5" /> },
    { value: "appartement", label: "Appartement", icon: <Building className="h-5 w-5" /> },
    { value: "copropriete", label: "Copropriété", icon: <Users className="h-5 w-5" /> },
  ];

  const travauxOptions = [
    { value: "isolation", label: "Isolation (murs, toiture, sols)", icon: <Thermometer className="h-4 w-4" /> },
    { value: "chauffage", label: "Chauffage / PAC", icon: <Zap className="h-4 w-4" /> },
    { value: "ventilation", label: "Ventilation / VMC", icon: <Shield className="h-4 w-4" /> },
    { value: "fenetres", label: "Fenêtres / Portes", icon: <Sparkles className="h-4 w-4" /> },
    { value: "solaire", label: "Énergie solaire", icon: <Award className="h-4 w-4" /> },
  ];

  const profilsRevenu = {
    bleu: { label: "Bleu - Très modestes", color: "bg-blue-500 text-white" },
    jaune: { label: "Jaune - Modestes", color: "bg-yellow-500 text-white" },
    violet: { label: "Violet - Intermédiaires", color: "bg-purple-500 text-white" },
    rose: { label: "Rose - Supérieurs", color: "bg-pink-500 text-white" }
  };

  const handleStepChange = (newStep: number) => {
    setStep(newStep);
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateAides = () => {
    // Simulation basique des aides (pour un vrai projet, intégrer une API)
    const baseMaPrimeRenov = 15000;
    const baseCee = 5000;
    const baseLocales = 2000;
    
    let multiplicateur = 1;
    if (formData.revenus === "modeste") multiplicateur = 1.3;
    if (formData.revenus === "tres_modeste") multiplicateur = 1.5;
    
    const travauxCount = formData.travaux.length;
    const travauxMultiplicateur = 1 + (travauxCount * 0.2);
    
    const maPrimeRenov = Math.round(baseMaPrimeRenov * multiplicateur * travauxMultiplicateur);
    const cee = Math.round(baseCee * travauxMultiplicateur);
    const aidesLocales = Math.round(baseLocales * multiplicateur);
    
    let profil = "jaune";
    if (formData.revenus === "tres_modeste") profil = "bleu";
    if (formData.revenus === "modeste") profil = "jaune";
    if (formData.revenus === "intermediaire") profil = "violet";
    if (formData.revenus === "superieur") profil = "rose";
    
    setEstimation({
      maPrimeRenov,
      cee,
      aidesLocales,
      total: maPrimeRenov + cee + aidesLocales,
      profilRevenu: profil
    });
    
    setStep(5); // Aller à la page des résultats
  };

  const handleContactRequest = () => {
    showSuccess("Votre demande a été enregistrée. Un expert vous rappellera sous 24h.");
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
              <Calculator className="h-5 w-5 text-green-500" />
              <span className="text-green-500 text-sm font-medium">SIMULATEUR D'AIDES</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Calculez immédiatement les aides auxquelles vous avez droit
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-10 max-w-3xl mx-auto">
              Une simulation fiable basée sur les dispositifs officiels : MaPrimeRénov', CEE et aides locales.
            </p>
            
            <Button 
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/20"
              onClick={() => setStep(0)}
            >
              <span className="flex items-center gap-2">
                Commencer la simulation
                <ArrowRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Bloc d'explication pédagogique */}
      <section className="py-12 bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Les <span className="text-green-500">aides disponibles</span> pour votre projet
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Découvrez les différents dispositifs d'aides auxquels vous pourriez prétendre
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "MaPrimeRénov'",
                description: "L'aide principale pour la rénovation énergétique de votre logement",
                icon: <Shield className="h-8 w-8 text-blue-500" />,
                details: ["Jusqu'à 20 000€", "Pour tous les propriétaires", "Travaux éligibles RGE"],
                color: "from-blue-500/20 to-cyan-500/20",
                borderColor: "border-blue-500/30"
              },
              {
                title: "Certificats d'Économies d'Énergie (CEE)",
                description: "Prime versée par les fournisseurs d'énergie pour vos travaux",
                icon: <Zap className="h-8 w-8 text-green-500" />,
                details: ["Prime supplémentaire", "Cumulable avec MaPrimeRénov'", "Versement rapide"],
                color: "from-green-500/20 to-emerald-500/20",
                borderColor: "border-green-500/30"
              },
              {
                title: "Aides Locales",
                description: "Subventions complémentaires de votre région ou département",
                icon: <MapPin className="h-8 w-8 text-purple-500" />,
                details: ["Aides régionales", "Subventions départementales", "Aides communales"],
                color: "from-purple-500/20 to-pink-500/20",
                borderColor: "border-purple-500/30"
              }
            ].map((aide, index) => (
              <Card 
                key={index}
                className={`bg-gray-900/50 border ${aide.borderColor} hover:border-white/50 transition-all duration-500 group hover:scale-[1.02] hover:shadow-xl hover:shadow-green-500/5`}
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${aide.color}`}>
                      {aide.icon}
                    </div>
                    <CardTitle className="text-xl font-bold text-white">{aide.title}</CardTitle>
                  </div>
                  <CardDescription className="text-gray-300">
                    {aide.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {aide.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-gray-400">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Simulateur interactif */}
      {step < 5 && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              {/* Barre de progression */}
              <div className="mb-8 md:mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">Votre simulation</h3>
                  <span className="text-green-500 font-bold">Étape {step + 1}/{steps.length}</span>
                </div>
                <div className="relative">
                  <Progress value={(step + 1) * 20} className="h-2 bg-gray-800" />
                  <div className="absolute top-0 left-0 h-2 bg-gradient-to-r from-green-500 via-yellow-500 to-orange-500 transition-all duration-500"
                       style={{ width: `${(step + 1) * 20}%` }} />
                </div>
                
                {/* Étapes */}
                <div className="flex justify-between mt-4">
                  {steps.map((s, index) => (
                    <button
                      key={index}
                      onClick={() => index <= step && handleStepChange(index)}
                      className={`flex flex-col items-center ${index <= step ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                        index <= step 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white scale-110' 
                          : 'bg-gray-800 text-gray-500'
                      }`}>
                        {s.icon}
                      </div>
                      <span className={`text-xs font-medium ${
                        index <= step ? 'text-white' : 'text-gray-500'
                      }`}>
                        {s.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Formulaire étape par étape */}
              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="pt-8">
                  {step === 0 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-6">Quel est votre type de logement ?</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {logementTypes.map((type) => (
                          <button
                            key={type.value}
                            onClick={() => {
                              handleInputChange('logementType', type.value);
                              handleStepChange(1);
                            }}
                            className={`p-6 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center space-y-4 group hover:scale-[1.02] ${
                              formData.logementType === type.value
                                ? 'border-green-500 bg-green-500/10'
                                : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                            }`}
                          >
                            <div className={`p-3 rounded-full ${
                              formData.logementType === type.value
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-800 text-gray-400 group-hover:text-green-500'
                            }`}>
                              {type.icon}
                            </div>
                            <span className="font-semibold text-white">{type.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-6">Quelle est l'année de construction de votre logement ?</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                          { label: "Avant 1948", value: "avant_1948" },
                          { label: "1949-1974", value: "1949_1974" },
                          { label: "1975-1990", value: "1975_1990" },
                          { label: "Après 1990", value: "apres_1990" }
                        ].map((periode) => (
                          <button
                            key={periode.value}
                            onClick={() => {
                              handleInputChange('anneeConstruction', periode.value);
                              handleStepChange(2);
                            }}
                            className={`p-4 rounded-lg border transition-all duration-300 ${
                              formData.anneeConstruction === periode.value
                                ? 'border-green-500 bg-green-500/10'
                                : 'border-gray-700 hover:border-green-500/50 hover:bg-white/5'
                            }`}
                          >
                            <span className={`font-medium ${
                              formData.anneeConstruction === periode.value ? 'text-green-500' : 'text-gray-300'
                            }`}>
                              {periode.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-6">Quel est le revenu fiscal de référence de votre foyer ?</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { label: "Très modestes", value: "tres_modeste", color: "bg-blue-500" },
                          { label: "Modestes", value: "modeste", color: "bg-yellow-500" },
                          { label: "Intermédiaires", value: "intermediaire", color: "bg-purple-500" },
                          { label: "Supérieurs", value: "superieur", color: "bg-pink-500" }
                        ].map((revenu) => (
                          <button
                            key={revenu.value}
                            onClick={() => {
                              handleInputChange('revenus', revenu.value);
                              handleStepChange(3);
                            }}
                            className={`p-6 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group hover:scale-[1.02] ${
                              formData.revenus === revenu.value
                                ? 'border-green-500 bg-green-500/10'
                                : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center space-x-4">
                              <div className={`w-3 h-8 ${revenu.color} rounded-full`} />
                              <div>
                                <div className="font-semibold text-white text-left">{revenu.label}</div>
                                <div className="text-sm text-gray-400">Définition INSEE</div>
                              </div>
                            </div>
                            <ChevronRight className={`h-5 w-5 ${
                              formData.revenus === revenu.value ? 'text-green-500' : 'text-gray-500'
                            }`} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-6">Combien de personnes composent votre foyer ?</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, "4+"].map((nombre) => (
                          <button
                            key={nombre}
                            onClick={() => {
                              handleInputChange('compositionFoyer', nombre.toString());
                              handleStepChange(4);
                            }}
                            className={`p-6 rounded-xl border-2 transition-all duration-300 group hover:scale-[1.02] ${
                              formData.compositionFoyer === nombre.toString()
                                ? 'border-green-500 bg-green-500/10'
                                : 'border-gray-800 hover:border-green-500/50 hover:bg-white/5'
                            }`}
                          >
                            <div className="text-3xl font-bold text-white mb-2">{nombre}</div>
                            <div className="text-gray-400">Personne{nombre !== 1 ? 's' : ''}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-6">Quels travaux envisagez-vous ?</h3>
                      <div className="space-y-3">
                        {travauxOptions.map((travail) => (
                          <button
                            key={travail.value}
                            onClick={() => {
                              const newTravaux = formData.travaux.includes(travail.value)
                                ? formData.travaux.filter(t => t !== travail.value)
                                : [...formData.travaux, travail.value];
                              handleInputChange('travaux', newTravaux);
                            }}
                            className={`w-full p-4 rounded-lg border transition-all duration-300 flex items-center justify-between group hover:scale-[1.02] ${
                              formData.travaux.includes(travail.value)
                                ? 'border-green-500 bg-green-500/10'
                                : 'border-gray-700 hover:border-green-500/50 hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 rounded ${
                                formData.travaux.includes(travail.value)
                                  ? 'bg-green-500 text-white'
                                  : 'bg-gray-800 text-gray-400'
                              }`}>
                                {travail.icon}
                              </div>
                              <span className={`font-medium ${
                                formData.travaux.includes(travail.value) ? 'text-white' : 'text-gray-300'
                              }`}>
                                {travail.label}
                              </span>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              formData.travaux.includes(travail.value)
                                ? 'border-green-500 bg-green-500'
                                : 'border-gray-600'
                            }`}>
                              {formData.travaux.includes(travail.value) && (
                                <CheckCircle className="h-4 w-4 text-white" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                      
                      <div className="pt-6">
                        <Button
                          onClick={calculateAides}
                          disabled={formData.travaux.length === 0}
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span className="flex items-center justify-center gap-2">
                            Calculer mes aides
                            <Calculator className="h-5 w-5" />
                          </span>
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Résultats */}
      {step === 5 && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4">
                  <Sparkles className="h-5 w-5 text-green-500" />
                  <span className="text-green-500 text-sm font-medium">ESTIMATION PERSONNALISÉE</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Votre estimation des aides
                </h2>
                <p className="text-gray-400">
                  Basée sur les informations fournies, voici les aides auxquelles vous pourriez prétendre
                </p>
              </div>

              {/* Badge de profil */}
              <div className="flex justify-center mb-8">
                <Badge 
                  className={`${profilsRevenu[estimation.profilRevenu as keyof typeof profilsRevenu]?.color} px-6 py-2 text-lg font-bold`}
                >
                  Profil {profilsRevenu[estimation.profilRevenu as keyof typeof profilsRevenu]?.label}
                </Badge>
              </div>

              {/* Montants estimés */}
              <Card className="bg-gray-900/50 border-gray-800 mb-8">
                <CardContent className="p-6 md:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    <div className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-blue-500 mb-2">
                        {estimation.maPrimeRenov.toLocaleString()}€
                      </div>
                      <div className="text-gray-400">MaPrimeRénov'</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-green-500 mb-2">
                        {estimation.cee.toLocaleString()}€
                      </div>
                      <div className="text-gray-400">CEE (Prime énergie)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-purple-500 mb-2">
                        {estimation.aidesLocales.toLocaleString()}€
                      </div>
                      <div className="text-gray-400">Aides locales</div>
                    </div>
                  </div>
                  
                  {/* Total */}
                  <div className="mt-8 pt-8 border-t border-gray-800">
                    <div className="text-center">
                      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                        {estimation.total.toLocaleString()}€
                      </div>
                      <div className="text-gray-400">Total estimé des aides</div>
                      <div className="text-sm text-green-500 mt-2">
                        Jusqu'à 80% du montant de vos travaux
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bloc d'appel à l'action */}
              <Card className="bg-gradient-to-r from-green-900/30 to-emerald-900/20 border-green-500/30">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Confirmer mon audit énergétique
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Un expert vous rappelle sous 24h pour valider votre éligibilité et maximiser vos aides.
                  </p>
                  <div className="space-y-4">
                    <Button 
                      onClick={handleContactRequest}
                      className="bg-white text-green-700 hover:bg-gray-100 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                    >
                      Être rappelé par un expert
                    </Button>
                    <div className="text-sm text-gray-400">
                      ✓ Audit gratuit • Devis précis • Accompagnement complet
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default SimulerAides;