import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import FilterListIcon from "@mui/icons-material/FilterList";
import { Close } from "@mui/icons-material";
import { setAllHotels } from "../store/hotelSlice";
import SideBar from "../components/SideBar";
import hotelsData from "../../hotelData.json";
import HotelCardList from "../components/HotelCardList";
import { Pagination } from "@mui/material";
const HomePage = ({ search, setSearch }) => {
  const dispatch = useDispatch();

  const [selectedArea, setSelectedArea] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 0]);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const itemPages = 10;
  const hotels = useSelector((state) => state.hotels.hotelList);

  useEffect(() => {
    const storedHotels = localStorage.getItem("hotels");
    if (!storedHotels) {
      localStorage.setItem("hotels", JSON.stringify(hotelsData));
      dispatch(setAllHotels(hotelsData));
    } else {
      dispatch(setAllHotels(JSON.parse(storedHotels)));
    }
  }, [dispatch]);

  const prices = useMemo(() => hotels.map((h) => h.price), [hotels]);

  const areas = useMemo(
    () => [...new Set(hotels.map((h) => h.area))].sort(),
    [hotels]
  );

  const hotelData = useMemo(
    () =>
      hotels.filter((hotel) => {
        const matchesSearch =
          hotel.title.toLowerCase().includes(search.toLowerCase()) ||
          hotel.area.toLowerCase().includes(search.toLowerCase()) ||
          hotel.description.toLowerCase().includes(search.toLowerCase());

        const matchesArea =
          selectedArea.length === 0 || selectedArea.includes(hotel.area);

        const matchesPrice =
          hotel.price >= priceRange[0] && hotel.price <= priceRange[1];

        return matchesSearch && matchesArea && matchesPrice;
      }),
    [hotels, search, selectedArea, priceRange]
  );
  useEffect(() => {
    setPage(1);
  }, [search, selectedArea, priceRange]);

  const totalPages = Math.max(1, Math.ceil(hotelData.length / itemPages));

  const getHotel = useMemo(() => {
    const startIndex = (page - 1) * itemPages;
    return hotelData.slice(startIndex, startIndex + itemPages);
  }, [hotelData, page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };
  return (
    <div>
      <div className="max-w-7xl mx-auto mt-4 px-4">
        <div className="flex items-center justify-between md:hidden mb-3">
          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 border border-gray-300 px-3 py-1.5 rounded-md text-sm bg-white shadow-sm"
          >
            <FilterListIcon fontSize="small" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="hidden md:block md:w-64 shrink-0">
            <SideBar
              areas={areas}
              priceRange={priceRange}
              selectedArea={selectedArea}
              setSelectedArea={setSelectedArea}
              setPriceRange={setPriceRange}
              prices={prices}
            />
          </div>

          <div className="flex-1">
            {hotelData.length === 0 ? (
              <div className="text-center mt-10 text-gray-500 font-semibold text-xl">
                No hotels found
              </div>
            ) : (
              <>
                <HotelCardList hotels={getHotel} />

                <div className="flex justify-center mt-6 mb-4">
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    shape="rounded"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0  md:hidden ">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowFilters(false)}
          />
          <div className="absolute left-0 top-16 h-full w-72 bg-gray-100 shadow-xl p-4 overflow-auto">
            <div className="flex items-center justify-between ">
              <h2 className="text-lg font-semibold"></h2>
              <button
                onClick={() => setShowFilters(false)}
                className="text-sm px-2 rounded hover:bg-gray-200 cursor-pointer"
              >
                <Close fontSize="small" />
              </button>
            </div>

            <SideBar
              areas={areas}
              priceRange={priceRange}
              selectedArea={selectedArea}
              setSelectedArea={setSelectedArea}
              setPriceRange={setPriceRange}
              prices={prices}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
