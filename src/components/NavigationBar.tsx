import { Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function NavigationBar() {
  return (
    <div className="flex gap-4">
      <Link href="/favourites">
        <Heart className="w-6 h-6 text-white hover:text-blue-400 transition" />
      </Link>
      <Link href="/cart">
        <ShoppingCart className="w-6 h-6 text-white hover:text-blue-400 transition" />
      </Link>
    </div>
  );
}
