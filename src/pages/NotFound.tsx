import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const popularPages = [
    { name: "Accueil", path: "/", icon: <Home className="h-4 w-4" /> },
    { name: "Simuler mes aides", path: "/simuler-aides", icon: <Search className="h-4 w-4" /> },
    { name: "Nos Services", path: "/decouvrir-nos-services", icon: <Compass className="h-4 w-4" /> },
    { name: "Contact", path: "/contact", icon: <ArrowLeft className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* Animated 404 */}
          <div className="relative mb-8">
            <div className="text-9xl font-bold text-gray-800/50">404</div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="text-6xl sm:text-8xl font-bold bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient">
                404
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Page introuvable
          </h1>
          
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Oups ! La page que vous recherchez semble s'être évaporée dans les airs... 
            Mais ne vous inquiétez pas, notre expertise en économies d'énergie est toujours disponible !
          </p>

          {/* Animated house */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-24 h-16 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg">
                {/* Roof */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[30px] border-r-[30px] border-b-[20px] border-l-transparent border-r-transparent border-b-green-500" />
                
                {/* Windows */}
                <div className="absolute top-4 left-4 w-3 h-4 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded" />
                <div className="absolute top-4 right-4 w-3 h-4 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded" />
                
                {/* Door */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-8 bg-gradient-to-b from-emerald-600 to-emerald-800 rounded-t-lg" />
              </div>
              
              {/* Energy particles */}
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-green-500 rounded-full animate-ping"
                  style={{
                    top: `${Math.random() * 40}px`,
                    left: `${Math.random() * 60}px`,
                    animationDelay: `${i * 0.5}s`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Suggested pages */}
          <div className="mb-8">
            <h3 className="text-white font-bold mb-4">Pages populaires</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {popularPages.map((page) => (
                <Button
                  key={page.name}
                  variant="outline"
                  className="border-white/10 hover:border-green-500 hover:bg-green-500/10 text-white"
                  onClick={() => navigate(page.path)}
                >
                  <span className="flex items-center gap-2">
                    {page.icon}
                    {page.name}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Main CTA */}
          <div className="space-y-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold"
              onClick={() => navigate("/")}
            >
              <span className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Retour à l'accueil
              </span>
            </Button>
            
            <p className="text-gray-500 text-sm">
              Ou contactez-nous au 01 23 45 67 89 pour toute assistance
            </p>
          </div>

          {/* Fun fact */}
          <div className="mt-12 p-4 bg-gradient-to-r from-green-900/20 to-emerald-900/10 border border-green-500/30 rounded-lg max-w-md mx-auto">
            <p className="text-gray-300 text-sm italic">
              💡 Saviez-vous qu'une bonne isolation peut réduire jusqu'à 30% votre consommation d'énergie ?
              <Button 
                variant="link" 
                className="text-green-500 p-0 ml-1 h-auto"
                onClick={() => navigate("/decouvrir-nos-services")}
              >
                Découvrir comment
              </Button>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default NotFound;