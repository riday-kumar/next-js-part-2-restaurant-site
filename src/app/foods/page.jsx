import FoodCard from "@/components/cards/FoodCard";
import React from "react";
import CartItems from "./CartItems";
import SearchField from "@/SearchField";

const getFoods = async (food) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${food}`,
  );
  const data = await res.json();
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return data.foods || [];
};

const FoodsPage = async ({ searchParams }) => {
  const { search = "" } = await searchParams;

  const foods = await getFoods(search);

  return (
    <div>
      <p className="text-4xl font-bold mb-5">
        Total <span className="text-orange-600">{foods.length} Foods</span>
      </p>

      {/* food search */}
      <SearchField></SearchField>

      <div className="grid grid-cols-5 gap-4">
        {/* All food */}
        <div className="col-span-4 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food}></FoodCard>
          ))}
        </div>
        {/* added food */}
        <div className="space-y-3 col-span-1 text-center border-2 border-gray-800 mx-3 p-3 rounded-lg">
          <h4 className="text-2xl font-medium">Cart Items</h4>
          <hr />
          <CartItems></CartItems>
        </div>
      </div>
    </div>
  );
};

export default FoodsPage;
