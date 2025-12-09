"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Merci pour votre inscription !", {
        description: "Vous recevrez bientôt nos actualités.",
      });
      setEmail("");
    }
  };

  return (
    <section className="bg-primary py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-playfair text-3xl font-bold text-primary-foreground mb-4">
            Restez informé
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives,
            nos nouveautés et des conseils de dégustation.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              required
            />
            <Button type="submit" variant="secondary" className="gap-2">
              <Send className="h-4 w-4" />
              S'inscrire
            </Button>
          </form>
          <p className="mt-4 text-xs text-primary-foreground/60">
            En vous inscrivant, vous acceptez notre{" "}
            <a href="/politique-confidentialite" className="underline hover:text-accent">
              politique de confidentialité
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
