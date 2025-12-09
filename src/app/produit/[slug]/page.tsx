"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { Star, Minus, Plus, ShoppingBag, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import {
  getProductBySlug,
  getRelatedProducts,
  getProductReviews,
  Variant,
} from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<Variant | undefined>(
    product?.variants?.[0]
  );

  const { addItem } = useCart();

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id, 4);
  const reviews = getProductReviews(product.id);

  const currentPrice = product.price + (selectedVariant?.priceModifier || 0);
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariant);
    toast.success("Ajouté au panier", {
      description: `${quantity}x ${product.name}`,
    });
  };

  const sizeVariants = product.variants?.filter((v) => v.type === "size") || [];
  const colorVariants = product.variants?.filter((v) => v.type === "color") || [];

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav
          items={[
            { label: "Boutique", href: "/boutique" },
            { label: product.category.name, href: `/boutique/${product.category.slug}` },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Product Gallery */}
          <ProductGallery images={product.images} productName={product.name} />

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <Link
                href={`/boutique/${product.category.slug}`}
                className="text-sm font-medium uppercase tracking-wide text-muted-foreground hover:text-primary"
              >
                {product.category.name}
              </Link>
            </div>

            <h1 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-5 w-5",
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "fill-muted text-muted"
                    )}
                  />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
              <span className="text-muted-foreground">
                ({product.reviewCount} avis)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-primary">
                {currentPrice.toFixed(2)} €
              </span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    {product.originalPrice!.toFixed(2)} €
                  </span>
                  <Badge variant="destructive">
                    -{Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}%
                  </Badge>
                </>
              )}
            </div>

            <p className="text-muted-foreground mb-6">{product.description}</p>

            <Separator className="my-6" />

            {/* Size Variants */}
            {sizeVariants.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Taille</label>
                <div className="flex flex-wrap gap-2">
                  {sizeVariants.map((variant) => (
                    <Button
                      key={variant.value}
                      variant={selectedVariant?.value === variant.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedVariant(variant)}
                    >
                      {variant.name}
                      {variant.priceModifier && variant.priceModifier > 0 && (
                        <span className="ml-1 text-xs opacity-70">
                          (+{variant.priceModifier}€)
                        </span>
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Variants */}
            {colorVariants.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Couleur</label>
                <div className="flex flex-wrap gap-2">
                  {colorVariants.map((variant) => (
                    <Button
                      key={variant.value}
                      variant={selectedVariant?.value === variant.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedVariant(variant)}
                    >
                      {variant.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Quantité</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground ml-2">
                  {product.stock} en stock
                </span>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              size="lg"
              className="w-full gap-2 mb-6"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-5 w-5" />
              Ajouter au panier
            </Button>

            {/* Features */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                <Truck className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Livraison gratuite</p>
                  <p className="text-muted-foreground">Dès 50€ d'achat</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                <Shield className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Paiement sécurisé</p>
                  <p className="text-muted-foreground">SSL 256-bit</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                <RotateCcw className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Retours gratuits</p>
                  <p className="text-muted-foreground">Sous 30 jours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {reviews.length > 0 && (
          <section className="mt-16">
            <h2 className="font-playfair text-2xl font-bold mb-6">
              Avis clients ({reviews.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{review.author}</span>
                        {review.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Achat vérifié
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(review.date).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-4 w-4",
                            i < review.rating
                              ? "fill-accent text-accent"
                              : "fill-muted text-muted"
                          )}
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="font-playfair text-2xl font-bold mb-6">
              Produits similaires
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
