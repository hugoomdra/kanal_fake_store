"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Product } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const defaultVariant = product.variants?.[0];
    addItem(product, 1, defaultVariant);
    toast.success("Ajouté au panier", {
      description: product.name,
    });
  };

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <Link href={`/produit/${product.slug}`}>
      <Card className="group h-full overflow-hidden transition-all duration-300 hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-secondary">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {hasDiscount && (
            <Badge className="absolute left-2 top-2 bg-destructive">
              -{discountPercentage}%
            </Badge>
          )}
          {product.featured && !hasDiscount && (
            <Badge className="absolute left-2 top-2 bg-accent text-accent-foreground">
              Vedette
            </Badge>
          )}
          <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
          <Button
            size="icon"
            className="absolute bottom-2 right-2 h-10 w-10 opacity-0 transition-opacity group-hover:opacity-100"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="h-5 w-5" />
          </Button>
        </div>
        <CardContent className="p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {product.category.name}
          </p>
          <h3 className="mb-2 font-playfair text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="mb-3 text-sm text-muted-foreground line-clamp-2">
            {product.shortDescription}
          </p>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount} avis)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">
              {product.price.toFixed(2)} €
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice!.toFixed(2)} €
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
