import Image from "next/image";
import { Award, Leaf, Users, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import { teamMembers, companyInfo } from "@/lib/data";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Nous sélectionnons uniquement les meilleurs produits, issus de producteurs passionnés et respectueux de leur terroir.",
  },
  {
    icon: Leaf,
    title: "Durabilité",
    description: "Notre engagement environnemental se traduit par des emballages recyclables et un approvisionnement responsable.",
  },
  {
    icon: Users,
    title: "Partage",
    description: "Nous croyons que le thé et le café sont des vecteurs de convivialité et de moments de partage.",
  },
  {
    icon: Globe,
    title: "Découverte",
    description: "Nous parcourons le monde pour vous faire découvrir des saveurs uniques et des traditions ancestrales.",
  },
];

export default function AProposPage() {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={[{ label: "À propos" }]} />

        {/* Hero Section */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center mb-16">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl mb-6">
              Notre Histoire
            </h1>
            <p className="text-muted-foreground mb-4">
              {companyInfo.name} est née en {companyInfo.foundedYear} de la passion
              d'une voyageuse pour les saveurs du monde. Après un séjour
              transformateur au Japon, Claire Fontaine a découvert l'art du thé
              dans toute sa richesse et sa profondeur.
            </p>
            <p className="text-muted-foreground mb-4">
              De retour à Paris, elle a décidé de partager cette découverte en
              ouvrant une petite boutique rue du Commerce. Ce qui n'était au
              départ qu'une passion est devenu une véritable mission : permettre
              à chacun d'accéder aux meilleurs thés, cafés et accessoires du
              monde.
            </p>
            <p className="text-muted-foreground">
              Aujourd'hui, nous continuons cette tradition d'excellence en
              sélectionnant avec soin chaque produit de notre catalogue. Notre
              équipe parcourt le monde à la recherche des meilleures récoltes et
              des artisans les plus talentueux.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80"
              alt="Notre boutique"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Values Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Nos Valeurs
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ces principes guident chacune de nos décisions et nous permettent de
              vous offrir une expérience d'exception.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardContent className="p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-16">
          <h2 className="font-playfair text-3xl font-bold text-foreground text-center mb-12">
            Notre Parcours
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden lg:block" />
            <div className="space-y-8 lg:space-y-12">
              {[
                {
                  year: "1987",
                  title: "Ouverture de la boutique",
                  description: "Claire Fontaine ouvre la première boutique rue du Commerce à Paris.",
                },
                {
                  year: "1995",
                  title: "Expansion du café",
                  description: "Ajout d'une gamme de cafés de spécialité, torréfiés sur place.",
                },
                {
                  year: "2005",
                  title: "Partenariats internationaux",
                  description: "Premiers accords directs avec des producteurs au Japon, en Chine et en Éthiopie.",
                },
                {
                  year: "2015",
                  title: "Collection artisanale",
                  description: "Lancement de notre collection de tasses et accessoires artisanaux.",
                },
                {
                  year: "2023",
                  title: "Boutique en ligne",
                  description: "Ouverture de la boutique en ligne pour servir toute la France.",
                },
              ].map((event, index) => (
                <div
                  key={event.year}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                    <Card>
                      <CardContent className="p-6">
                        <span className="text-accent font-bold text-lg">
                          {event.year}
                        </span>
                        <h3 className="font-playfair text-xl font-semibold mt-1 mb-2">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="hidden lg:flex h-4 w-4 rounded-full bg-primary z-10" />
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Notre Équipe
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Une équipe passionnée, dévouée à vous faire découvrir le meilleur du
              thé et du café.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <Card key={member.id} className="overflow-hidden">
                <div className="relative aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-playfair text-xl font-semibold">
                    {member.name}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
