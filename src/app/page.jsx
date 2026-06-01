import React from "react";

const Home = () => {
  return (
    <div className="flex flex-col gap-5 min-h-screen justify-center items-stretch">
      <div className="relative text-center">
        <h2 className="text-4xl font-bold">Next Js Fetching & Rendering</h2>
        <h2 className="text-8xl absolute inset-0 -top-20 opacity-10 font-medium">
          Fetching Rendering & styling
        </h2>
      </div>
      <div className="mx-auto">
        <button className="btn btn-primary">Lets Explore</button>
      </div>
    </div>
  );
};

export default Home;
