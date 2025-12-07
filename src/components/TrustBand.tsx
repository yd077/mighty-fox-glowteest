import { useEffect, useState } from "react";
import { BadgeCheck, Award, Shield, Star } from "lucide-react";

const TrustBand = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("trust-band");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const certifications = [
    { name: "RGE Qualibat", icon: <BadgeCheck className="h-8 w-8" />, color: "text-blue-400" },
    { name: "France Rénov'", icon: <Award className="h-8 w-8" />, color: "text-red-400" },
    { name: "MaPrimeRénov'", icon: <Shield className="h-8 w-8" />, color: "text-yellow-400" },
    { name: "OPQIBI", icon: <Star className="h-8 w-8" />, color: "text-purple-400" },
  ];

  return (
    <section id="trust-band" className="py-12 bg-gradient-to-r from-gray-900 to-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-white mb-2">
            Certifications et partenaires
          </h2>
          <p className="text-gray-400">
            Nos labels de qualité garantissent un accompagnement expert et des aides optimisées
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={cert.name}
              className={`flex flex-col items-center justify-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 transition-all duration-500 transform ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`${cert.color} mb-4`}>{cert.icon}</div>
              <div className="text-center">
                <div className="font-bold text-white mb-1">{cert.name}</div>
                <div className="text-xs text-gray-400">Certifié</div>
              </div>
            </div>
          ))}
        </div>

        {/* Animated logos row */}
        <div className="mt-12 overflow-hidden">
          <div className="flex space-x-12 animate-marquee whitespace-nowrap">
            {[
              "ENGIE", "EDF", "TOTAL", "SAINT-GOBAIN", 
              "VELUX", "ATLANTIC", "DAIKIN", "MIELE"
            ].map((logo, index) => (
              <div
                key={index}
                className="text-gray-500 hover:text-white transition-colors text-lg font-medium"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TrustBand;