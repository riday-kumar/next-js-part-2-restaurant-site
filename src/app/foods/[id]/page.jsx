import React from "react";

const getSingleFood = async (id) => {
  const res = await fetch(
    ` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
  );
  const data = await res.json();
  return data.details;
};

const FoodDetails = async ({ params }) => {
  const { id } = await params;
  const food = await getSingleFood(id);

  if (!food) {
    return <h2>Food Not Found</h2>;
  }
  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative h-[300px] md:h-full min-h-[400px]">
            <img
              src={food.foodImg}
              alt={food.title}
              fill
              className="object-cover rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
            />
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col justify-center">
            <div className="flex gap-2 mb-4">
              <div className="badge badge-success">{food.category}</div>

              <div className="badge badge-outline">{food.area}</div>
            </div>

            <h1 className="text-4xl font-bold mb-4">{food.title}</h1>

            <p className="text-3xl font-bold text-primary mb-6">
              ${food.price}
            </p>

            <div className="flex flex-wrap gap-3">
              <button className="btn btn-primary">Add to Cart</button>

              <a
                href={food.video}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Watch Recipe
              </a>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Food Information</h2>

              <div className="space-y-2">
                <p>
                  <span className="font-medium">Category:</span> {food.category}
                </p>

                <p>
                  <span className="font-medium">Cuisine:</span> {food.area}
                </p>

                <p>
                  <span className="font-medium">Meal ID:</span> {food.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
