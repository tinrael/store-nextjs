import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Filters({ onApply }: any) {
  const searchParams = useSearchParams();

  const emptyFilters = {
    categories: [] as string[],
    minPrice: "",
    maxPrice: "",
    sortBy: "",
    order: "",
  };

  const [filters, setFilters] = useState(emptyFilters);
  const [isClearEnabled, setIsClearEnabled] = useState(false);

  useEffect(() => {
    const categories = searchParams.get("categories")?.split(",") || [];
    const minPrice = searchParams.get("minPrice") || "";
    const maxPrice = searchParams.get("maxPrice") || "";
    const sortBy = searchParams.get("sortBy") || "";
    const order = searchParams.get("order") || "";

    setFilters({
      categories,
      minPrice,
      maxPrice,
      sortBy,
      order,
    });
  }, []);

  useEffect(() => {
    const hasChanges =
      filters.categories.length > 0 ||
      filters.minPrice !== "" ||
      filters.maxPrice !== "" ||
      filters.sortBy !== "" ||
      filters.order !== "";
    setIsClearEnabled(hasChanges);
  }, [filters]);

  const categories = [
    "Men's clothing",
    "Women's clothing",
    "Jewelery",
    "Electronics",
  ];

  const handleChange = (event: any) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (event: any) => {
    const { value, checked } = event.target;
    setFilters((prev) => {
      if (checked) {
        return { ...prev, categories: [...prev.categories, value] };
      } else {
        return {
          ...prev,
          categories: prev.categories.filter((category) => category !== value),
        };
      }
    });
  };

  const handleApply = () => {
    onApply(filters);
  };

  const handleClear = () => {
    setFilters(emptyFilters);
    onApply(emptyFilters);
  };

  return (
    <div className="p-4 border shadow-sm bg-gray-900 text-white space-y-3">
      <h2 className="text-lg font-semibold">Filters</h2>

      <div className="flex space-x-2">
        <input
          name="minPrice"
          type="number"
          value={filters.minPrice}
          onChange={handleChange}
          placeholder="Min price"
          className="w-1/2 p-2 border bg-gray-800"
        />
        <input
          name="maxPrice"
          type="number"
          value={filters.maxPrice}
          onChange={handleChange}
          placeholder="Max price"
          className="w-1/2 p-2 border bg-gray-800"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Categories</label>
        <div className="space-y-1">
          {categories.map((category) => (
            <label key={category} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={category}
                checked={filters.categories.includes(category)}
                onChange={handleCategoryChange}
                className="accent-blue-600"
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block mb-1">Sort by</label>
        <select
          name="sortBy"
          value={filters.sortBy}
          onChange={handleChange}
          className="w-full p-2 border bg-gray-800"
        >
          <option value="">None</option>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </div>

      <div>
        <label className="block mb-1">Order</label>
        <select
          name="order"
          value={filters.order}
          onChange={handleChange}
          className="w-full p-2 border bg-gray-800"
        >
          <option value="">Default</option>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={handleApply}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 transition"
        >
          Apply
        </button>
        <button
          onClick={handleClear}
          disabled={!isClearEnabled}
          className={`flex-1 py-2 transition ${
            isClearEnabled
              ? "bg-gray-700 hover:bg-gray-600 text-white"
              : "bg-gray-700 opacity-50 cursor-not-allowed text-gray-400"
          }`}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
