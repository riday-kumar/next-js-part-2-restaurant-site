import Link from "next/link";
import React from "react";
import CartButton from "./CartButton";

const FoodCard = ({ food }) => {
  const { id, title, foodImg, category, price } = food;

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200">
      <figure className="relative h-56 w-full">
        <img src={foodImg} alt={title} fill className="object-cover" />
      </figure>

      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="card-title line-clamp-1">{title}</h2>

          <div className="badge badge-success">{category}</div>
        </div>

        <p className="text-2xl font-bold text-primary">${price}</p>

        <div className="card-actions justify-end mt-4">
          <Link href={`/foods/${id}`} className="btn btn-outline btn-primary">
            View Details
          </Link>

          <CartButton food={food}></CartButton>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
