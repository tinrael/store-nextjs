import Link from "next/link";
import Image from "next/image";
import FavouriteButton from "./FavouriteButton";

export default function ProductCard({
  id,
  image,
  name,
  category,
  price,
  variant = "default",
}: {
  id: string;
  image: string;
  name: string;
  category?: string;
  price: number;
  variant?: "default" | "minimal";
}) {
  const isDefault = variant === "default";
  return (
    <div
      className={
        isDefault
          ? "relative border p-4 shadow-sm bg-gray-900 text-white hover:scale-[1.02] transition-transform duration-200"
          : "relative bg-gray-800 p-4 hover:bg-gray-700 transition"
      }
    >
      <div className="absolute top-3 right-3 z-10">
        <FavouriteButton id={id} name={name} price={price} image={image} />
      </div>
      <Link href={`/catalogue/${id}`} className="block">
        <div
          className={
            isDefault
              ? "relative w-full h-48 mb-3"
              : "relative w-full h-40 mb-3"
          }
        >
          <Image src={image} alt={name} fill className="object-contain" />
        </div>
        <h3 className={isDefault ? "text-lg font-semibold" : "font-semibold"}>
          {name}
        </h3>
        {isDefault && <p className="text-sm text-gray-400">{category}</p>}
        <p
          className={
            isDefault ? "text-blue-400 font-bold mt-2" : "text-blue-400"
          }
        >
          ${price}
        </p>
      </Link>
    </div>
  );
}
