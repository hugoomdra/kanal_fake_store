import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, Award, Leaf, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { CategoryCard } from "@/components/category-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { Newsletter } from "@/components/newsletter";
import { categories, getFeaturedProducts, testimonials } from "@/lib/data";

const features = [
  {
    icon: Truck,
    title: "Livraison Gratuite",
    description: "Dès 50€ d'achat en France métropolitaine",
  },
  {
    icon: Award,
    title: "Qualité Premium",
    description: "Sélection rigoureuse des meilleurs produits",
  },
  {
    icon: Leaf,
    title: "Éco-responsable",
    description: "Emballages recyclables et sourcing éthique",
  },
  {
    icon: HeartHandshake,
    title: "Service Client",
    description: "Conseils personnalisés et support réactif",
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1920&q=80"
          alt="Tasse de thé fumante"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-playfair text-4xl font-bold text-white sm:text-5xl lg:text-6xl mb-6">
              L'art du thé et du café d'exception
            </h1>
            <p className="text-lg text-white/90 mb-8">
              Depuis 1987, nous sélectionnons pour vous les meilleurs thés, cafés
              et accessoires du monde entier. Découvrez une expérience gustative
              unique.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link href="/boutique">
                  Découvrir la boutique
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                <Link href="/a-propos">Notre histoire</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 p-4 rounded-lg bg-white"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-4">
              Nos Catégories
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explorez notre sélection soigneusement élaborée de thés, cafés,
              tasses artisanales et accessoires pour sublimer vos moments de
              dégustation.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-4">
                Produits Vedettes
              </h2>
              <p className="text-muted-foreground max-w-2xl">
                Nos coups de cœur, sélectionnés avec soin par notre équipe
                d'experts.
              </p>
            </div>
            <Button asChild variant="outline" className="hidden sm:flex gap-2">
              <Link href="/boutique">
                Voir tout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button asChild variant="outline" className="gap-2">
              <Link href="/boutique">
                Voir tous les produits
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80"
                alt="Notre boutique"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-6">
                Une passion depuis 1987
              </h2>
              <p className="text-muted-foreground mb-4">
                La Maison du Thé est née de la passion d'une voyageuse pour les
                saveurs du monde. Après un séjour transformateur au Japon, Claire
                Fontaine a décidé de partager sa découverte de l'art du thé avec
                les Parisiens.
              </p>
              <p className="text-muted-foreground mb-6">
                Aujourd'hui, nous continuons cette tradition d'excellence en
                sélectionnant les meilleurs thés, cafés et accessoires auprès de
                producteurs passionnés du monde entier.
              </p>
              <Button asChild variant="outline" className="gap-2">
                <Link href="/a-propos">
                  Découvrir notre histoire
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez les témoignages de notre communauté de passionnés.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </>
  );
}
