"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";
import { toast } from "sonner";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeItem,
    updateQuantity,
    totalPrice,
    clearCart,
  } = useCart();

  const handleCheckout = () => {
    toast.info("Fonctionnalité bientôt disponible", {
      description: "Le paiement en ligne sera disponible prochainement.",
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-playfair text-xl">Votre Panier</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <p className="text-muted-foreground">Votre panier est vide</p>
            <Button asChild onClick={() => setIsOpen(false)}>
              <Link href="/boutique">Découvrir nos produits</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-4">
                {items.map((item) => {
                  const variantModifier =
                    item.selectedVariant?.priceModifier || 0;
                  const itemPrice = item.product.price + variantModifier;

                  return (
                    <div
                      key={`${item.product.id}-${item.selectedVariant?.value || "default"}`}
                      className="flex gap-4"
                    >
                      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-secondary">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium line-clamp-1">
                              {item.product.name}
                            </h3>
                            {item.selectedVariant && (
                              <p className="text-xs text-muted-foreground">
                                {item.selectedVariant.name}
                              </p>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              removeItem(
                                item.product.id,
                                item.selectedVariant?.value
                              )
                            }
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                  item.selectedVariant?.value
                                )
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                  item.selectedVariant?.value
                                )
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-sm font-medium">
                            {(itemPrice * item.quantity).toFixed(2)} €
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Sous-total</span>
                <span className="text-sm">{totalPrice.toFixed(2)} €</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Livraison</span>
                <span className="text-sm">
                  {totalPrice >= 50 ? "Gratuite" : "4.90 €"}
                </span>
              </div>
              <Separator className="my-2" />
              <div className="flex items-center justify-between py-2">
                <span className="font-medium">Total</span>
                <span className="font-medium">
                  {(totalPrice >= 50
                    ? totalPrice
                    : totalPrice + 4.9
                  ).toFixed(2)}{" "}
                  €
                </span>
              </div>
              <p className="mb-4 text-xs text-muted-foreground">
                {totalPrice < 50 &&
                  `Plus que ${(50 - totalPrice).toFixed(2)} € pour la livraison gratuite !`}
              </p>
              <div className="space-y-2">
                <Button className="w-full" onClick={handleCheckout}>
                  Commander
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    clearCart();
                    toast.success("Panier vidé");
                  }}
                >
                  Vider le panier
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
