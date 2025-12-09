import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Category } from "@/lib/data";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/boutique/${category.slug}`}>
      <Card className="group relative h-64 overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <CardContent className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="font-playfair text-2xl font-bold text-white mb-2">
            {category.name}
          </h3>
          <p className="text-sm text-white/80 line-clamp-2 mb-3">
            {category.description}
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:text-white transition-colors">
            Découvrir
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
