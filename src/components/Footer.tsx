import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <footer className="bg-black pt-12 sm:pt-16 md:pt-20 pb-6 sm:pb-8">
      {/* Gradient top line */}
      <div className="container mx-auto px-4 sm:px-6">
        <div className="gradient-energy h-1 rounded-full mb-12 sm:mb-16" />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16">
          {/* Column 1: Logo & Slogan */}
          <div>
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center group hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300">
                  FEC
                </span>
              </div>
              <div>
                <div className="text-white font-bold text-lg sm:text-xl">
                  France Energy Conseils
                </div>
                <div className="text-green-500 text-xs sm:text-sm font-medium">
                  Expert RGE Qualifié
                </div>
              </div>
            </div>
            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              L'expertise française au service de votre transition énergétique depuis 2010.
            </p>
            
            {/* French flag subtle touch */}
            <div className="flex space-x-1 group cursor-pointer">
              <div className="w-3 h-6 sm:w-4 sm:h-8 bg-blue-600 rounded group-hover:bg-blue-500 transition-colors duration-300" />
              <div className="w-3 h-6 sm:w-4 sm:h-8 bg-white rounded group-hover:bg-gray-200 transition-colors duration-300" />
              <div className="w-3 h-6 sm:w-4 sm:h-8 bg-red-600 rounded group-hover:bg-red-500 transition-colors duration-300" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6">Liens rapides</h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                "Accueil",
                "Audit Énergétique", 
                "Rénovation Globale",
                "Nos Réalisations",
                "Blog",
                "Contact"
              ].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-green-500 transition-all duration-300 text-sm sm:text-base group/link flex items-center"
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full opacity-0 group-hover/link:opacity-100 mr-2 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6">Contact</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-3 group/contact">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mt-0.5 group-hover/contact:scale-110 transition-transform duration-300" />
                <div>
                  <div className="text-white text-sm sm:text-base">Siège social</div>
                  <div className="text-gray-400 text-xs sm:text-sm">
                    123 Avenue de la Transition<br />
                    75000 Paris
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 group/contact">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 group-hover/contact:scale-110 transition-transform duration-300" />
                <div>
                  <div className="text-white text-sm sm:text-base">Téléphone</div>
                  <div className="text-gray-400 text-sm">01 23 45 67 89</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 group/contact">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 group-hover/contact:scale-110 transition-transform duration-300" />
                <div>
                  <div className="text-white text-sm sm:text-base">Email</div>
                  <div className="text-gray-400 text-sm">contact@france-energy-conseils.fr</div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-6">
              Restez informé
            </h3>
            <p className="text-gray-400 mb-4 text-sm sm:text-base">
              Recevez nos conseils et actualités sur les aides et la rénovation énergétique.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 text-sm sm:text-base transition-all duration-300"
                  required
                />
                {subscribed && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 animate-pulse">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                )}
              </div>
              
              <Button 
                type="submit"
                className="w-full group/btn bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 rounded-lg font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/20"
              >
                <span className="flex items-center justify-center gap-2">
                  {subscribed ? "Inscrit !" : "S'inscrire"}
                  <Send className={`h-4 w-4 ${subscribed ? 'hidden' : 'group-hover/btn:translate-x-1 transition-transform'}`} />
                </span>
              </Button>
            </form>
            
            {subscribed && (
              <div className="mt-3 text-green-500 text-sm text-center animate-fadeIn">
                Merci pour votre inscription !
              </div>
            )}
            
            {/* Social links */}
            <div className="flex space-x-3 mt-4 sm:mt-6">
              {[
                { icon: <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />, label: "Facebook" },
                { icon: <Instagram className="h-4 w-4 sm:h-5 sm:h-5" />, label: "Instagram" },
                { icon: <Linkedin className="h-4 w-4 sm:h-5 sm:h-5" />, label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="p-2 bg-gray-900 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-green-500 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 sm:pt-8 border-t border-gray-900">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} France Energy Conseils. Tous droits réservés.
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <a href="#" className="text-gray-500 hover:text-white text-xs sm:text-sm transition-colors duration-300 hover:scale-105">
                Mentions légales
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-xs sm:text-sm transition-colors duration-300 hover:scale-105">
                Politique de confidentialité
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-xs sm:text-sm transition-colors duration-300 hover:scale-105">
                CGV
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-xs sm:text-sm transition-colors duration-300 hover:scale-105">
                Cookies
              </a>
            </div>
          </div>
          
          {/* Certification badges */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6">
            {["RGE Qualibat", "France Rénov'", "MaPrimeRénov'", "Certifié OPQIBI"].map((cert) => (
              <div 
                key={cert}
                className="px-3 py-1.5 bg-gray-900/50 border border-gray-800 rounded-full text-gray-400 text-xs hover:text-green-500 hover:border-green-500/30 hover:scale-105 transition-all duration-300 cursor-default"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </footer>
  );
};

export default Footer;