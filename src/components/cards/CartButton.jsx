"use client";
import { CartContext } from "@/context/CartProvider";
import React, { use, useState } from "react";

const CartButton = ({ food }) => {
  const [inCart, setInCart] = useState(false);
  const { addToCart } = use(CartContext);
  const handleAddToCart = () => {
    setInCart(true);
    addToCart(food);
  };

  return (
    <button
      disabled={inCart}
      onClick={handleAddToCart}
      className="btn btn-primary disabled:bg-gray-400 disabled:font-bold disabled:text-black "
    >
      {inCart ? "Added" : "Add to Cart"}
    </button>
  );
};

export default CartButton;
