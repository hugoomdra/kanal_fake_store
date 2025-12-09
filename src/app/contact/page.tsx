"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import { companyInfo } from "@/lib/data";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    content: `${companyInfo.address}\n${companyInfo.postalCode} ${companyInfo.city}`,
  },
  {
    icon: Phone,
    title: "Téléphone",
    content: companyInfo.phone,
  },
  {
    icon: Mail,
    title: "Email",
    content: companyInfo.email,
  },
  {
    icon: Clock,
    title: "Horaires",
    content: "Lun - Sam : 10h - 19h\nDimanche : Fermé",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message envoyé !", {
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={[{ label: "Contact" }]} />

        <div className="text-center mb-12">
          <h1 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Contactez-nous
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une question, une suggestion ou simplement envie de discuter thé et
            café ? Notre équipe est à votre écoute.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-playfair text-2xl font-semibold mb-6">
                Envoyez-nous un message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Nom complet
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jean Dupont"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jean@exemple.fr"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-2"
                  >
                    Sujet
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Question sur une commande"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Votre message..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Envoyer le message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactInfo.map((info) => (
                <Card key={info.title}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {info.content}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Map Placeholder */}
            <Card className="overflow-hidden">
              <div className="relative aspect-video bg-secondary flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Carte interactive
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}
                  </p>
                </div>
              </div>
            </Card>

            {/* FAQ Teaser */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-playfair text-xl font-semibold mb-3">
                  Questions fréquentes
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <strong>Délais de livraison :</strong> 2-4 jours ouvrés en
                    France métropolitaine.
                  </li>
                  <li>
                    <strong>Retours :</strong> Gratuits sous 30 jours, produits
                    non ouverts.
                  </li>
                  <li>
                    <strong>Conseils :</strong> Notre équipe est disponible pour
                    vous guider dans vos choix.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
