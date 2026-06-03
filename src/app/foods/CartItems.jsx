"use client";
import { CartContext } from "@/context/CartProvider";
import React, { use } from "react";

const CartItems = () => {
  const { cart } = use(CartContext);
  return (
    <div>
      <p className="text-xl">{cart.length} items Added</p>
      <div className="space-y-3">
        {cart.map((cart_item, index) => (
          <>
            <div key={index} className="flex items-center gap-2">
              <img className="w-10" src={cart_item?.foodImg} alt="" />
              <div>
                <p className="font-medium">{cart_item?.title}</p>
                <p>price : {cart_item?.price}</p>
              </div>
            </div>
            <hr />
          </>
        ))}
      </div>
    </div>
  );
};

export default CartItems;
