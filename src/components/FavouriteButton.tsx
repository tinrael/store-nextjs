"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { toggleFavourite, isFavourite } from "@/utils/favourites";

export default function FavouriteButton({
  id,
  name,
  price,
  image,
}: {
  id: string;
  name: string;
  price: number;
  image: string;
}) {
  const [active, setActive] = useState(isFavourite(id));

  const handleClick = () => {
    setActive(
      toggleFavourite({
        id,
        name,
        price,
        image,
      })
    );
  };

  return (
    <button onClick={handleClick} className="ml-3">
      <Heart
        className={`w-6 h-6 transition ${
          active ? "text-blue-400 fill-blue-400" : "text-white"
        }`}
      />
    </button>
  );
}
