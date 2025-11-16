"use client";

import { useEffect, useState } from "react";
import { getFavourites, FavouriteItem } from "@/utils/favourites";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";

export default function FavouritesPage() {
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);

  useEffect(() => {
    setFavourites(getFavourites());
  }, []);

  if (favourites.length === 0) {
    return (
      <div className="text-center mt-20 text-gray-400">
        <p>No favourite products.</p>
        <Link
          href="/catalogue"
          className="text-blue-500 hover:underline mt-3 inline-block"
        >
          Back to Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto text-white">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Favourites</h1>
        <Link
          href="/catalogue"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500"
        >
          Back
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {favourites.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            variant="minimal"
          />
        ))}
      </div>
    </div>
  );
}
