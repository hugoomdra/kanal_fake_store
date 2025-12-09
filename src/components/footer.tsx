"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { companyInfo } from "@/lib/data";

const footerLinks = {
  boutique: [
    { name: "Tasses", href: "/boutique/tasses" },
    { name: "Thés", href: "/boutique/thes" },
    { name: "Cafés", href: "/boutique/cafes" },
    { name: "Accessoires", href: "/boutique/accessoires" },
  ],
  informations: [
    { name: "À propos", href: "/a-propos" },
    { name: "Contact", href: "/contact" },
    { name: "Livraison & Retours", href: "/livraison" },
  ],
  legal: [
    { name: "Mentions légales", href: "/mentions-legales" },
    { name: "CGV", href: "/cgv" },
    { name: "Politique de confidentialité", href: "/politique-confidentialite" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-playfair text-xl font-bold">La Maison du Thé</h3>
            <p className="text-sm text-primary-foreground/80">
              Depuis {companyInfo.foundedYear}, nous sélectionnons pour vous les
              meilleurs thés, cafés et accessoires du monde entier.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-primary-foreground/80 transition-colors hover:text-accent"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 transition-colors hover:text-accent"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 transition-colors hover:text-accent"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Boutique Links */}
          <div>
            <h4 className="mb-4 font-semibold">Boutique</h4>
            <ul className="space-y-2">
              {footerLinks.boutique.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Links */}
          <div>
            <h4 className="mb-4 font-semibold">Informations</h4>
            <ul className="space-y-2">
              {[...footerLinks.informations, ...footerLinks.legal].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 font-semibold">Newsletter</h4>
            <p className="mb-4 text-sm text-primary-foreground/80">
              Recevez nos offres exclusives et nos nouveautés.
            </p>
            <form
              className="space-y-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder="Votre email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button
                type="submit"
                variant="secondary"
                className="w-full"
              >
                S'inscrire
              </Button>
            </form>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-primary-foreground/60 sm:flex-row">
          <p>
            © 2024 {companyInfo.name}. Tous droits
            réservés.
          </p>
          <p>
            {companyInfo.address}, {companyInfo.postalCode} {companyInfo.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
