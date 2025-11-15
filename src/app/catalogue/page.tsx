"use client";

import Filters from "@/components/Filters";
import ProductCard from "@/components/ProductCard";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import NavigationBar from "@/components/NavigationBar";

export type Product = {
  _id: string;
  image: string;
  name: string;
  category: string;
  price: number;
  description: string;
};

export default function Catalogue() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(3);
  const [filters, setFilters] = useState<any>({});

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const categories = searchParams.get("categories")?.split(",") || [];
    const minPrice = searchParams.get("minPrice") || "";
    const maxPrice = searchParams.get("maxPrice") || "";
    const sortBy = searchParams.get("sortBy") || "";
    const order = searchParams.get("order") || "";
    const pageFromUrl = parseInt(searchParams.get("page") || "1", 10);

    setFilters({ categories, minPrice, maxPrice, sortBy, order });
    setPage(pageFromUrl);
  }, []);

  useEffect(() => {
    (async () => {
      const queryParams = new URLSearchParams();
      if (filters.categories?.length > 0) {
        queryParams.append("categories", filters.categories.join(","));
      }
      if (filters.minPrice !== undefined && filters.minPrice !== "") {
        queryParams.append("minPrice", filters.minPrice);
      }
      if (filters.maxPrice !== undefined && filters.maxPrice !== "") {
        queryParams.append("maxPrice", filters.maxPrice);
      }
      if (filters.sortBy) {
        queryParams.append("sortBy", filters.sortBy);
      }
      if (filters.order) {
        queryParams.append("order", filters.order);
      }
      queryParams.append("page", page.toString());
      const queryString = queryParams.toString();
      router.replace(`?${queryString}`);
      setProducts(await fetchProducts(`?${queryString}`));
    })();
  }, [page, filters]);

  async function applyFilters(filters: any) {
    setFilters(filters);
    setPage(1);
  }

  async function fetchProducts(
    queryString = "",
    limit = 6
  ): Promise<Product[]> {
    const response = await fetch(
      `http://127.0.0.1:3001/products${queryString}&limit=${limit}`
    );
    const data = await response.json();
    setTotalPages(Math.max(1, Math.ceil(data.total / limit)));
    return data.products;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Catalogue</h1>
        <NavigationBar />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <Filters onApply={applyFilters} />
        </div>

        <div className="md:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard
                  key={product._id}
                  id={product._id}
                  image={product.image}
                  name={product.name}
                  category={product.category}
                  price={product.price}
                />
              ))
            ) : (
              <p className="text-gray-400">No products found.</p>
            )}
          </div>

          {products.length > 0 && (
            <div className="flex justify-center items-center mt-6 gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((page) => page - 1)}
                className="px-3 py-1 border disabled:opacity-50"
              >
                Previous
              </button>

              <span>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage((page) => page + 1)}
                className="px-3 py-1 border disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
