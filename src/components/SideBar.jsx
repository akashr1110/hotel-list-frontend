import React, { useEffect, useMemo } from "react";
import { useSelector } from "react-redux";

const SideBar = ({
  areas,
  priceRange,
  selectedArea,
  setSelectedArea,
  setPriceRange,
}) => {
  const hotels = useSelector((state) => state.hotels.hotelList);

  const prices = useMemo(() => hotels.map((h) => h.price), [hotels]);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  useEffect(() => {
    if (prices.length) {
      setPriceRange([minPrice, maxPrice]);
    }
  }, [minPrice, maxPrice, prices.length]);

  return (
    <div className="w-full md:w-64 bg-gray-100 p-4 md:h-screen md:sticky md:top-16 overflow-auto rounded-md">
      <h2 className="text-xl font-semibold mb-6">Filters</h2>

      <div className="mb-6">
        <h3 className="font-medium mb-3">Locations</h3>

        {areas.map((area) => (
          <label key={area} className="flex items-center mb-3 cursor-pointer">
            <input
              type="checkbox"
              className="mr-2 accent-blue-600"
              checked={selectedArea.includes(area)}
              onChange={() => {
                setSelectedArea(
                  selectedArea.includes(area)
                    ? selectedArea.filter((a) => a !== area)
                    : [...selectedArea, area]
                );
              }}
            />
            {area}
          </label>
        ))}
      </div>

      <div className="mb-6">
        <h3 className="font-medium mb-3">Price Range</h3>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([minPrice, parseInt(e.target.value, 10)])
          }
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-sm mt-2">
          <span>₹ {priceRange[0]}</span>
          <span>₹ {priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
