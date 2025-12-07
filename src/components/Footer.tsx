import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-20 pb-8">
      {/* Gradient top line */}
      <div className="container mx-auto px-4">
        <div className="gradient-energy h-1 rounded-full mb-16" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Logo & Slogan */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FEC</span>
              </div>
              <div>
                <div className="text-white font-bold text-xl">
                  France Energy Conseils
                </div>
                <div className="text-green-500 text-sm font-medium">
                  Expert RGE Qualifié
                </div>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              L'expertise française au service de votre transition énergétique depuis 2010.
            </p>
            
            {/* French flag subtle touch */}
            <div className="flex space-x-1">
              <div className="w-4 h-8 bg-blue-600 rounded" />
              <div className="w-4 h-8 bg-white rounded" />
              <div className="w-4 h-8 bg-red-600 rounded" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Liens rapides</h3>
            <ul className="space-y-3">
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
                    className="text-gray-400 hover:text-green-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-white">Siège social</div>
                  <div className="text-gray-400 text-sm">
                    123 Avenue de la Transition<br />
                    75000 Paris
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-white">Téléphone</div>
                  <div className="text-gray-400">01 23 45 67 89</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-white">Email</div>
                  <div className="text-gray-400">contact@france-energy-conseils.fr</div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Restez informé
            </h3>
            <p className="text-gray-400 mb-4">
              Recevez nos conseils et actualités sur les aides et la rénovation énergétique.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-500"
              />
              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors">
                S'inscrire
              </button>
            </div>
            
            {/* Social links */}
            <div className="flex space-x-4 mt-6">
              {[
                { icon: <Facebook className="h-5 w-5" />, label: "Facebook" },
                { icon: <Instagram className="h-5 w-5" />, label: "Instagram" },
                { icon: <Linkedin className="h-5 w-5" />, label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="p-2 bg-gray-900 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-green-500 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-900">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 text-sm mb-4 md:mb-0">
              © {currentYear} France Energy Conseils. Tous droits réservés.
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-white text-sm">
                Mentions légales
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-sm">
                Politique de confidentialité
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-sm">
                CGV
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-sm">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;