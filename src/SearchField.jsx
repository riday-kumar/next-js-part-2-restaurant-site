"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const SearchField = () => {
  const router = useRouter();
  const params = useSearchParams();

  const handleSearch = (e) => {
    e.preventDefault();
    const formValue = e.target.food.value;

    const newParams = new URLSearchParams(params.toString()); // query string is being copy
    // console.log("get new params", newParams);

    newParams.set("search", formValue); // update search params value
    router.push(`?${newParams}`);
  };

  return (
    <form onSubmit={handleSearch} className="join mb-5">
      <div className="">
        <label className="input validator join-item">
          <input
            type="text"
            name="food"
            placeholder="search your food"
            required
          />
        </label>
        <div className="validator-hint hidden">search your food</div>
      </div>
      <button className="btn btn-success join-item">Search</button>
    </form>
  );
};

export default SearchField;
