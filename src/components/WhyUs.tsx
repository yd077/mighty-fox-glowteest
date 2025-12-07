import { CheckCircle, Users, Clock, Award } from "lucide-react";

const WhyUs = () => {
  const benefits = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Experts RGE certifiés",
      description: "Une équipe d'experts qualifiés et formés aux dernières normes"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Garantie de résultats",
      description: "Nous garantissons vos économies d'énergie contractuellement"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Accompagnement complet",
      description: "Du diagnostic à la réalisation, un interlocuteur unique"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "+50M€ d'aides obtenues",
      description: "Expertise reconnue dans l'optimisation des aides financières"
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#1a1a1a] to-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="fade-up">
            <h2 className="text-4xl font-bold mb-6">
              Pourquoi choisir{" "}
              <span className="text-green-500">France Energy Conseils</span> ?
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Plus qu'un simple prestataire, nous sommes votre partenaire de confiance 
              pour une transition énergétique réussie et rentable.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-green-500 p-2 bg-green-500/10 rounded-lg">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
                    <p className="text-gray-400">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-gradient-to-r from-green-900/20 to-emerald-900/10 rounded-xl border border-green-500/20">
              <div className="flex items-center space-x-4">
                <div className="text-3xl font-bold text-green-500">-70%</div>
                <div>
                  <div className="font-bold text-white">Réduction moyenne</div>
                  <div className="text-gray-400 text-sm">de la facture énergétique de nos clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - 3D Energy Scale Visualization */}
          <div className="relative fade-up delay-200">
            <div className="relative h-[500px] bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-800">
              {/* House visualization */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  {/* Energy scale background */}
                  <div className="absolute inset-0 gradient-energy opacity-20 blur-3xl rounded-full w-96 h-96" />
                  
                  {/* Energy scale rings */}
                  <div className="relative w-80 h-80 mx-auto">
                    {[0, 1, 2, 3, 4, 5].map((ring) => (
                      <div
                        key={ring}
                        className="absolute inset-0 border-2 rounded-full animate-pulse"
                        style={{
                          top: `${ring * 20}px`,
                          left: `${ring * 20}px`,
                          right: `${ring * 20}px`,
                          bottom: `${ring * 20}px`,
                          borderColor: `hsl(${120 - ring * 20}, 70%, 45%)`,
                          animationDelay: `${ring * 200}ms`,
                          animationDuration: '3s'
                        }}
                      />
                    ))}
                    
                    {/* House in the center */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative w-40 h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-2xl">
                        {/* Roof */}
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[50px] border-r-[50px] border-b-[30px] border-l-transparent border-r-transparent border-b-green-500" />
                        
                        {/* Solar panels */}
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-gradient-to-r from-blue-900 to-blue-800 rounded" />
                        
                        {/* Windows */}
                        <div className="absolute top-8 left-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded" />
                        <div className="absolute top-8 right-4 w-6 h-8 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded" />
                        
                        {/* Door */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-gradient-to-b from-emerald-600 to-emerald-800 rounded-t-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Energy efficiency labels */}
              <div className="absolute top-8 left-8">
                <div className="bg-gradient-to-r from-red-500 to-yellow-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                  Classe G → F
                </div>
              </div>
              <div className="absolute bottom-8 right-8">
                <div className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-full font-bold text-sm">
                  Classe A ← B
                </div>
              </div>
            </div>

            {/* Animated energy particles */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-green-500 rounded-full animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${3 + Math.random() * 2}s`
                  }}
                />
              ))}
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
      `}</style>
    </section>
  );
};

export default WhyUs;