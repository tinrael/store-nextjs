"use client";

import { useEffect, useState } from "react";
import {
  getCart,
  removeFromCart,
  clearCart,
  CartItem,
  updateQuantity,
} from "@/utils/cart";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleRemove = (id: string) => {
    removeFromCart(id);
    setCart(getCart());
  };

  const handleClear = () => {
    clearCart();
    setCart([]);
  };

  const handleQuantityChange = (id: string, delta: number) => {
    updateQuantity(id, delta);
    setCart(getCart());
  };

  const totalPrice = cart.reduce(
    (accumulator, item) => accumulator + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="text-center mt-20 text-gray-400">
        <p>Your cart is empty.</p>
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
      <h1 className="text-3xl mb-6 font-bold">Your Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b border-gray-700 py-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-20 h-20">
              <Image
                src={item.image}
                alt={item.name}
                width={60}
                height={60}
                className="object-contain w-full h-full"
              />
            </div>
            <div>
              <Link
                href={`/catalogue/${item.id}`}
                className="font-semibold hover:text-blue-400"
              >
                {item.name}
              </Link>
              <p>
                ${item.price} × {item.quantity}
              </p>

              <div className="flex items-center mt-2">
                <button
                  onClick={() => handleQuantityChange(item.id, -1)}
                  className="px-2 py-1"
                >
                  −
                </button>
                <span className="px-4 bg-gray-800">{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item.id, 1)}
                  className="px-2 py-1"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="mb-1 font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-500 hover:text-red-400"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="flex justify-between items-center mt-6 text-lg">
        <span>Total:</span>
        <span className="font-semibold">${totalPrice.toFixed(2)}</span>
      </div>

      <div className="mt-6 flex justify-between">
        <Link
          href="/catalogue"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500"
        >
          Back
        </Link>
        <button
          onClick={handleClear}
          className="px-4 py-2 bg-red-600 hover:bg-red-500"
        >
          Clear Cart
        </button>
        <Link
          href="/checkout"
          className="px-4 py-2 bg-green-600 hover:bg-green-500"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
