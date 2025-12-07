import { CheckCircle, Users, Clock, Award, Shield, Target } from "lucide-react";

const WhyUs = () => {
  const benefits = [
    {
      icon: <Users className="h-5 w-5 sm:h-6 sm:w-6" />,
      title: "Experts RGE certifiés",
      description: "Une équipe d'experts qualifiés et formés aux dernières normes",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Shield className="h-5 w-5 sm:h-6 sm:w-6" />,
      title: "Garantie de résultats",
      description: "Nous garantissons vos économies d'énergie contractuellement",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Clock className="h-5 w-5 sm:h-6 sm:w-6" />,
      title: "Accompagnement complet",
      description: "Du diagnostic à la réalisation, un interlocuteur unique",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Award className="h-5 w-5 sm:h-6 sm:w-6" />,
      title: "+50M€ d'aides obtenues",
      description: "Expertise reconnue dans l'optimisation des aides financières",
      color: "from-yellow-500 to-orange-500"
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#1a1a1a] to-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4">
              <span className="text-green-500 text-sm font-medium">POURQUOI NOUS CHOISIR</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Votre partenaire de confiance pour une{" "}
              <span className="text-green-500">transition réussie</span>
            </h2>
            
            <p className="text-gray-400 mb-6 md:mb-8 text-base sm:text-lg">
              Plus qu'un simple prestataire, nous sommes votre allié pour une transition énergétique 
              rentable et durable.
            </p>

            <div className="space-y-4 sm:space-y-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="group relative p-4 sm:p-5 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10 hover:scale-[1.01] hover:shadow-xl hover:shadow-green-500/5"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-500`} />
                  
                  <div className="relative flex items-start space-x-3 sm:space-x-4">
                    <div className={`p-2.5 sm:p-3 bg-gradient-to-br ${benefit.color} rounded-lg text-white group-hover:scale-110 transition-transform duration-300`}>
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1 sm:mb-2 text-base sm:text-lg group-hover:text-green-400 transition-colors duration-300">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Card */}
            <div className="mt-8 md:mt-10 p-5 sm:p-6 bg-gradient-to-r from-green-900/20 to-emerald-900/10 rounded-xl border border-green-500/20 hover:border-green-500/40 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 group">
              <div className="flex items-center space-x-4 sm:space-x-6">
                <div className="relative">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-500 group-hover:scale-110 transition-transform duration-300">
                    -70%
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <Target className="h-5 w-5 text-green-500/50" />
                  </div>
                </div>
                <div>
                  <div className="font-bold text-white text-lg sm:text-xl">Réduction moyenne</div>
                  <div className="text-gray-400 text-sm sm:text-base">de la facture énergétique de nos clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - 3D Energy Scale Visualization */}
          <div className="relative fade-up delay-200 mt-8 lg:mt-0">
            <div className="relative h-[400px] sm:h-[450px] md:h-[500px] bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-800 group hover:border-green-500/50 transition-all duration-500">
              {/* Animated background */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-green-500 to-transparent rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-blue-500 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
              </div>
              
              {/* Energy scale visualization */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  {/* Energy scale rings */}
                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto">
                    {[0, 1, 2, 3, 4].map((ring) => (
                      <div
                        key={ring}
                        className="absolute inset-0 border rounded-full animate-pulse group-hover:animate-spin"
                        style={{
                          top: `${ring * 20}px`,
                          left: `${ring * 20}px`,
                          right: `${ring * 20}px`,
                          bottom: `${ring * 20}px`,
                          borderColor: `hsl(${120 - ring * 20}, 70%, ${45 + ring * 5}%)`,
                          borderWidth: `${ring === 0 ? '2px' : '1px'}`,
                          animationDelay: `${ring * 200}ms`,
                          animationDuration: `${3 + ring}s`
                        }}
                      />
                    ))}
                    
                    {/* House in the center */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative w-32 h-24 sm:w-36 sm:h-28 md:w-40 md:h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-2xl group-hover:scale-105 transition-transform duration-500">
                        {/* Solar panels */}
                        <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 w-24 sm:w-28 md:w-32 h-2 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 rounded group-hover:from-green-900 group-hover:via-green-700 group-hover:to-green-900 transition-all duration-500" />
                        
                        {/* Roof */}
                        <div className="absolute -top-4 sm:-top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[40px] sm:border-l-[45px] md:border-l-[50px] border-r-[40px] sm:border-r-[45px] md:border-r-[50px] border-b-[24px] sm:border-b-[28px] border-l-transparent border-r-transparent border-b-green-500 group-hover:border-b-green-400 transition-colors duration-300" />
                        
                        {/* Windows */}
                        <div className="absolute top-6 sm:top-7 left-3 sm:left-4 w-4 h-5 sm:w-5 sm:h-6 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded group-hover:from-yellow-300 group-hover:to-yellow-500 transition-all duration-300" />
                        <div className="absolute top-6 sm:top-7 right-3 sm:right-4 w-4 h-5 sm:w-5 sm:h-6 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded group-hover:from-yellow-300 group-hover:to-yellow-500 transition-all duration-300" />
                        
                        {/* Door */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-10 sm:w-7 sm:h-12 md:w-8 md:h-16 bg-gradient-to-b from-emerald-600 to-emerald-800 rounded-t-lg group-hover:from-emerald-500 group-hover:to-emerald-700 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Energy efficiency labels */}
              <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                <div className="bg-gradient-to-r from-red-500 to-yellow-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm group-hover:scale-105 transition-transform duration-300">
                  Classe G → F
                </div>
              </div>
              <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6">
                <div className="bg-gradient-to-r from-green-400 to-green-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm group-hover:scale-105 transition-transform duration-300">
                  Classe A ← B
                </div>
              </div>

              {/* Animated energy particles */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-green-500 rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${2 + Math.random() * 2}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        .animate-float {
          animation: float linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default WhyUs;