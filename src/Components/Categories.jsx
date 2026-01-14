import React, { useState } from "react";

const categories = ["All", "Electronics", "Accessories", "Home", "Sports"];

const Categories = ({ setSelectedCategory }) => {
   
  const [active, setActive] = useState("All");

  const handleClick = (cat) => {
    setActive(cat);
    setSelectedCategory(cat);
    
  };

  return (
    <div className="px-4 py-4">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`px-4 py-2 rounded-lg font-medium ${
              active === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Categories;
