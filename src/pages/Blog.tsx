import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, User, Clock, ArrowRight, BookOpen,
  TrendingUp, Shield, Euro, Home, Zap, Leaf,
  MessageSquare, Share2, Bookmark, Thermometer
} from "lucide-react";

const Blog = () => {
  const articles = [
    {
      id: 1,
      title: "MaPrimeRénov' 2024 : Ce qui change pour vos travaux",
      excerpt: "Découvrez les nouvelles conditions d'éligibilité et les montants des aides pour l'année 2024.",
      category: "Aides financières",
      readTime: "5 min",
      date: "15 Jan 2024",
      author: "Jean Dupont",
      views: "1.2k",
      featured: true,
      color: "from-blue-900/30 to-cyan-900/30"
    },
    {
      id: 2,
      title: "Isolation thermique : Par où commencer ?",
      excerpt: "Guide complet pour choisir la bonne isolation selon votre type de logement et votre budget.",
      category: "Isolation",
      readTime: "8 min",
      date: "10 Jan 2024",
      author: "Marie Martin",
      views: "2.3k",
      featured: true,
      color: "from-green-900/30 to-emerald-900/30"
    },
    {
      id: 3,
      title: "Pompe à chaleur : Le guide ultime du choix",
      excerpt: "Air/eau, géothermie, réversible : quelle PAC choisir pour votre maison ?",
      category: "Chauffage",
      readTime: "7 min",
      date: "5 Jan 2024",
      author: "Pierre Leroy",
      views: "1.8k",
      featured: false,
      color: "from-purple-900/30 to-pink-900/30"
    },
    {
      id: 4,
      title: "Rénovation globale : Étape par étape",
      excerpt: "Comment planifier et réussir une rénovation énergétique complète de votre logement.",
      category: "Conseils",
      readTime: "10 min",
      date: "28 Déc 2023",
      author: "Sophie Bernard",
      views: "3.1k",
      featured: false,
      color: "from-amber-900/30 to-orange-900/30"
    },
    {
      id: 5,
      title: "Certificats d'Économies d'Énergie : Mode d'emploi",
      excerpt: "Comment bénéficier des primes CEE en plus de MaPrimeRénov'.",
      category: "Aides financières",
      readTime: "6 min",
      date: "20 Déc 2023",
      author: "Thomas Moreau",
      views: "1.5k",
      featured: false,
      color: "from-red-900/30 to-rose-900/30"
    },
    {
      id: 6,
      title: "Solaire photovoltaïque : Rentabilité et aides",
      excerpt: "Calcul du retour sur investissement et aides disponibles pour l'installation de panneaux solaires.",
      category: "Énergies renouvelables",
      readTime: "9 min",
      date: "15 Déc 2023",
      author: "Lucie Petit",
      views: "2.7k",
      featured: false,
      color: "from-indigo-900/30 to-violet-900/30"
    }
  ];

  const categories = [
    { name: "Tous les articles", count: 24 },
    { name: "Aides financières", count: 8 },
    { name: "Isolation", count: 5 },
    { name: "Chauffage", count: 4 },
    { name: "Énergies renouvelables", count: 3 },
    { name: "Conseils pratiques", count: 4 }
  ];

  const popularTags = [
    "MaPrimeRénov'", "CEE", "Isolation", "PAC", "Solaire", "VMC", "Travaux", "Économies", "RGE"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 pt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
              <BookOpen className="h-5 w-5 text-green-500" />
              <span className="text-green-500 text-sm font-medium">BLOG & ACTUALITÉS</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              L'expertise <span className="text-green-500">énergie</span> à portée de clic
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-10 max-w-3xl mx-auto">
              Guides, conseils et actualités pour réussir votre projet de rénovation énergétique.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un article, un conseil, une aide..."
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 text-base"
                />
                <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-500 hover:bg-green-600 text-white">
                  Rechercher
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-900/50 border-white/10 sticky top-24">
                <CardHeader>
                  <CardTitle className="text-white">Catégories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        className="w-full flex items-center justify-between p-3 text-left hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <span className="text-gray-300">{category.name}</span>
                        <Badge variant="outline" className="bg-white/5">
                          {category.count}
                        </Badge>
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-8">
                    <h4 className="font-bold text-white mb-4">Tags populaires</h4>
                    <div className="flex flex-wrap gap-2">
                      {popularTags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="bg-white/5 text-gray-300 hover:bg-green-500/20 hover:text-green-500 cursor-pointer"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Newsletter Sidebar */}
                  <div className="mt-8 p-4 bg-gradient-to-r from-green-900/20 to-emerald-900/10 border border-green-500/30 rounded-lg">
                    <h4 className="font-bold text-white mb-2">Newsletter</h4>
                    <p className="text-gray-400 text-sm mb-3">
                      Recevez nos conseils directement dans votre boîte mail.
                    </p>
                    <input
                      type="email"
                      placeholder="Votre email"
                      className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded text-white text-sm mb-2"
                    />
                    <Button className="w-full bg-green-500 hover:bg-green-600 text-white text-sm">
                      S'abonner
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Articles Grid */}
            <div className="lg:col-span-3">
              {/* Featured Articles */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-6">Articles à la une</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {articles.filter(a => a.featured).map((article) => (
                    <Card key={article.id} className={`bg-gradient-to-br ${article.color} border-white/10 hover:border-white/20 transition-all duration-500 group hover:scale-[1.02]`}>
                      <CardHeader>
                        <div className="flex justify-between items-center mb-4">
                          <Badge className="bg-white/10 text-white border-white/20">
                            {article.category}
                          </Badge>
                          <div className="flex items-center text-gray-400 text-sm">
                            <Clock className="h-3 w-3 mr-1" />
                            {article.readTime}
                          </div>
                        </div>
                        <CardTitle className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors">
                          {article.title}
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          {article.excerpt}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center text-gray-400">
                            <User className="h-3 w-3 mr-2" />
                            {article.author}
                          </div>
                          <div className="flex items-center text-gray-400">
                            <Calendar className="h-3 w-3 mr-2" />
                            {article.date}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button variant="ghost" className="text-green-500 hover:text-green-400 hover:bg-green-500/10 p-0">
                          Lire l'article
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>

              {/* All Articles */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Tous les articles</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {articles.filter(a => !a.featured).map((article) => (
                    <Card key={article.id} className="bg-gray-900/50 border-white/10 hover:border-white/20 transition-all duration-300">
                      <CardHeader className="pb-3">
                        <Badge className="w-fit mb-3 bg-white/10 text-white border-white/20">
                          {article.category}
                        </Badge>
                        <CardTitle className="text-lg font-bold text-white mb-2">
                          {article.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pb-3">
                        <p className="text-gray-400 text-sm mb-4">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center text-gray-400">
                            <Calendar className="h-3 w-3 mr-1" />
                            {article.date}
                          </div>
                          <div className="flex items-center text-gray-400">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            {article.views} vues
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button variant="ghost" className="text-green-500 hover:text-green-400 hover:bg-green-500/10 p-0 text-sm">
                          Lire la suite
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" className="border-white/20 hover:border-white hover:bg-white/5 text-white">
                  Charger plus d'articles
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 md:py-16 bg-gray-900/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Nos <span className="text-green-500">conseils</span> pratiques
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Des astuces simples pour améliorer l'efficacité énergétique de votre logement
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Thermometer className="h-8 w-8 text-blue-500" />,
                title: "Réglez votre thermostat",
                tip: "Baissez d'1°C la nuit pour économiser 7% sur votre facture"
              },
              {
                icon: <Shield className="h-8 w-8 text-green-500" />,
                title: "Isolation des combles",
                tip: "Premier poste d'économies : jusqu'à 30% de déperditions"
              },
              {
                icon: <Zap className="h-8 w-8 text-yellow-500" />,
                title: "Éclairage LED",
                tip: "Remplacez vos ampoules classiques pour -80% de consommation"
              },
              {
                icon: <Leaf className="h-8 w-8 text-emerald-500" />,
                title: "Ventilation naturelle",
                tip: "Aérez 10 min par jour pour renouveler l'air sans déperdition"
              }
            ].map((tip, idx) => (
              <Card key={idx} className="bg-white/5 border-white/10 hover:border-green-500/50 hover:scale-[1.02] transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-4">
                    {tip.icon}
                  </div>
                  <h4 className="font-bold text-white mb-2">{tip.title}</h4>
                  <p className="text-gray-400 text-sm">{tip.tip}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-8 bg-gradient-to-br from-green-900/20 to-emerald-900/10 rounded-2xl border border-green-500/30">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Besoin de conseils personnalisés ?
              </h3>
              
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Nos experts sont à votre disposition pour répondre à toutes vos questions sur la rénovation énergétique.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold"
                >
                  Poser une question à un expert
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-2 border-white/20 hover:border-white hover:bg-white/5 text-white px-8 py-6 text-lg font-semibold"
                >
                  Télécharger nos guides
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;