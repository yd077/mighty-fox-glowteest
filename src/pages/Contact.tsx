import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  MapPin, Phone, Mail, Clock, MessageSquare, User, 
  Building, Home, CheckCircle, Send, ArrowRight,
  Mailbox, Shield, Users as UsersIcon, Calendar
} from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    projectType: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simuler l'envoi du formulaire
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (formData.firstName && formData.email && formData.message) {
      showSuccess("Votre message a été envoyé avec succès ! Nous vous répondrons sous 48h.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        projectType: ""
      });
    } else {
      showError("Veuillez remplir tous les champs obligatoires.");
    }

    setIsSubmitting(false);
  };

  const contactMethods = [
    {
      icon: <Phone className="h-6 w-6 text-green-500" />,
      title: "Téléphone",
      details: ["01 23 45 67 89", "Du lundi au vendredi de 9h à 18h"],
      action: "Appeler maintenant"
    },
    {
      icon: <Mail className="h-6 w-6 text-blue-500" />,
      title: "Email",
      details: ["contact@france-energy-conseils.fr", "Réponse sous 24h"],
      action: "Envoyer un email"
    },
    {
      icon: <MapPin className="h-6 w-6 text-purple-500" />,
      title: "Bureau principal",
      details: ["123 Avenue de la Transition", "75000 Paris"],
      action: "Voir sur la carte"
    },
    {
      icon: <Clock className="h-6 w-6 text-amber-500" />,
      title: "Horaires",
      details: ["Lundi - Vendredi : 9h-18h", "Samedi : 9h-13h"],
      action: "Prendre rendez-vous"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 pt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
              <MessageSquare className="h-5 w-5 text-green-500" />
              <span className="text-green-500 text-sm font-medium">CONTACT & RENDEZ-VOUS</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Parlons de votre <span className="text-green-500">projet</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-10 max-w-3xl mx-auto">
              Nos experts RGE sont à votre écoute pour étudier votre projet et vous proposer la solution adaptée.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, idx) => (
              <Card key={idx} className="bg-gray-900/50 border-white/10 hover:border-green-500/50 hover:scale-[1.02] transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-full mb-4">
                    {method.icon}
                  </div>
                  <h3 className="font-bold text-white mb-2">{method.title}</h3>
                  {method.details.map((detail, i) => (
                    <p key={i} className="text-gray-400 text-sm mb-1">{detail}</p>
                  ))}
                  <Button variant="ghost" className="text-green-500 hover:text-green-400 hover:bg-green-500/10 mt-3 text-sm">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <div>
              <Card className="bg-gray-900/50 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Envoyez-nous un message</CardTitle>
                  <CardDescription className="text-gray-400">
                    Remplissez ce formulaire et nous vous recontacterons sous 24h.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-white">
                          Prénom <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          placeholder="Votre prénom"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="bg-white/5 border-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-white">Nom</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="Votre nom"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="bg-white/5 border-white/10 text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-white">
                          Email <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="votre@email.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-white/5 border-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-white">Téléphone</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="01 23 45 67 89"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="bg-white/5 border-white/10 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-white">Sujet</Label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Objet de votre message"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="projectType" className="text-white">Type de projet</Label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white focus:outline-none focus:border-green-500"
                      >
                        <option value="">Sélectionnez un projet</option>
                        <option value="audit">Audit énergétique</option>
                        <option value="isolation">Isolation</option>
                        <option value="chauffage">Chauffage / PAC</option>
                        <option value="global">Rénovation globale</option>
                        <option value="aides">Aides financières</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-white">
                        Message <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Décrivez votre projet ou posez-nous vos questions..."
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="bg-white/5 border-white/10 text-white resize-none"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        className="w-4 h-4 text-green-500 bg-white/5 border-white/10 rounded focus:ring-green-500"
                      />
                      <Label htmlFor="privacy" className="text-gray-400 text-sm">
                        J'accepte la politique de confidentialité et que mes données soient traitées dans le cadre de ma demande.
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 text-lg font-semibold transition-all duration-300 hover:scale-[1.02] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        "Envoi en cours..."
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Envoyer mon message
                          <Send className="h-5 w-5" />
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Information Sidebar */}
            <div className="space-y-6">
              {/* Assurance Card */}
              <Card className="bg-gradient-to-r from-green-900/20 to-emerald-900/10 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Shield className="h-10 w-10 text-green-500 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-white text-lg mb-2">Notre engagement</h3>
                      <ul className="space-y-2">
                        {[
                          "Réponse sous 24h ouvrées",
                          "Audit gratuit sans engagement",
                          "Expertise RGE certifiée",
                          "Accompagnement jusqu'aux aides",
                          "Garantie de résultat"
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-center text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Card */}
              <Card className="bg-gray-900/50 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Questions fréquentes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      q: "Combien coûte un audit énergétique ?",
                      a: "L'audit est gratuit pour les projets de rénovation accompagnés par nos soins."
                    },
                    {
                      q: "Quels sont vos délais d'intervention ?",
                      a: "Premier rendez-vous sous 48h, audit complet en 1 semaine."
                    },
                    {
                      q: "Êtes-vous éligible aux aides même en location ?",
                      a: "Oui, sous certaines conditions. Nos experts vous conseillent."
                    }
                  ].map((faq, idx) => (
                    <div key={idx} className="p-3 bg-white/5 rounded-lg">
                      <div className="font-bold text-white mb-1">{faq.q}</div>
                      <div className="text-gray-400 text-sm">{faq.a}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Team Card */}
              <Card className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <UsersIcon className="h-10 w-10 text-blue-500 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-white text-lg mb-2">Notre équipe</h3>
                      <p className="text-gray-300 text-sm">
                        Une équipe de 15 experts RGE à votre service : thermiciens, conseillers en énergie, gestionnaires de projet.
                      </p>
                      <Button variant="ghost" className="text-blue-500 hover:text-blue-400 hover:bg-blue-500/10 mt-3 text-sm p-0">
                        Découvrir l'équipe
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="bg-gray-900/50 border-white/10">
                <CardContent className="p-0">
                  <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-gray-500 mx-auto mb-2" />
                      <div className="text-white font-bold">Paris - Siège social</div>
                      <div className="text-gray-400 text-sm">123 Avenue de la Transition</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gray-900/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-8 bg-gradient-to-br from-green-900/20 to-emerald-900/10 rounded-2xl border border-green-500/30">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Prêt à transformer votre logement ?
              </h3>
              
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Réservez votre audit énergétique gratuit et découvrez les économies que vous pourriez réaliser.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg font-semibold"
                  onClick={() => showSuccess("Rendez-vous réservé ! Un expert vous rappellera pour confirmer.")}
                >
                  <span className="flex items-center gap-2">
                    Prendre rendez-vous
                    <Calendar className="h-5 w-5" />
                  </span>
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-2 border-white/20 hover:border-white hover:bg-white/5 text-white px-8 py-6 text-lg font-semibold"
                  onClick={() => window.open('tel:0123456789')}
                >
                  <span className="flex items-center gap-2">
                    Appeler maintenant
                    <Phone className="h-5 w-5" />
                  </span>
                </Button>
              </div>
              
              <div className="mt-6 text-sm text-gray-400">
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Sans engagement
                  </span>
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Gratuit
                  </span>
                  <span className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Sous 48h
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

export default Contact;