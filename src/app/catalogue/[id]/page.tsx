"use client";

import Image from "next/image";
import { Product } from "../page";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { addToCart } from "@/utils/cart";
import { toggleFavourite } from "@/utils/favourites";
import ProductCard from "@/components/ProductCard";
import NavigationBar from "@/components/NavigationBar";
import FavouriteButton from "@/components/FavouriteButton";

export default function ProductPage() {
  const params = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const response = await fetch(
        `http://127.0.0.1:3001/products/${params.id}`
      );
      const data = await response.json();
      setProduct(data);
      const responseSimilarProducts = await fetch(
        `http://127.0.0.1:3001/products/${params.id}/similar`
      );
      const dataSimilarProducts = await responseSimilarProducts.json();
      setSimilarProducts(dataSimilarProducts);
    })();
  }, []);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto mt-6 mb-6 bg-gray-900 text-white shadow-md">
      <div className="flex justify-between items-center mb-6">
        <nav className="text-sm text-gray-400">
          <Link href="/catalogue" className="hover:text-blue-400">
            Catalogue
          </Link>{" "}
          /{" "}
          <Link
            href={`/catalogue?categories=${encodeURIComponent(
              product.category
            )}`}
            className="hover:text-blue-400"
          >
            {product.category}
          </Link>{" "}
          / <span className="text-gray-300">{product.name}</span>
        </nav>
        <NavigationBar />
      </div>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full h-96">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain"
          />
        </div>
        <div>
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <FavouriteButton
              id={product._id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          </div>
          <p className="text-sm text-gray-400 mb-4">{product.category}</p>
          <p className="text-blue-400 text-2xl font-semibold mb-6">
            ${product.price}
          </p>
          <p className="text-gray-300 leading-relaxed mb-6">
            {product.description}
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-green-600 hover:bg-green-500 transition"
            >
              Add to Cart
            </button>
            <Link
              href="/catalogue"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 transition"
            >
              Back
            </Link>
          </div>
        </div>
      </div>
      {similarProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Similar Products</h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similarProducts.map((product) => (
              <ProductCard
                key={product._id}
                id={product._id}
                image={product.image}
                name={product.name}
                price={product.price}
                variant="minimal"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
