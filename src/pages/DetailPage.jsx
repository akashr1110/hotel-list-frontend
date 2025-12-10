import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import StarIcon from "@mui/icons-material/Star";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleIcon from "@mui/icons-material/People";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const hotelId = Number(id);
  const hotel = useSelector((state) =>
    state.hotels.hotelList.find((h) => h.id === hotelId)
  );

  if (!hotel) {
    return (
      <div className="max-w-4xl mx-auto mt-8 px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4 cursor-pointer"
        >
          <ArrowBackIcon fontSize="small" />
          <span>Back to hotels</span>
        </button>
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-600">Hotel not found</p>
        </div>
      </div>
    );
  }

  const mapUrl = `https://www.google.com/maps?q=${hotel.latitude},${hotel.longitude}&z=15&output=embed`;

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6 cursor-pointer"
        >
          <ArrowBackIcon fontSize="small" />
          <span>Back to hotels</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative h-96 overflow-hidden">
            <img
              src={hotel.imageUrl}
              alt={hotel.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {hotel.title}
                </h1>

                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <LocationOnIcon fontSize="small" />
                  <span>{hotel.area}</span>
                </div>

                <p className="text-gray-700 leading-relaxed">
                  {hotel.description}
                </p>
              </div>

              <div className="md:text-right bg-gray-50 rounded-xl p-4 md:min-w-[200px]">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  ₹{hotel.price}
                </div>

                <div className="flex items-center justify-end gap-3 text-sm">
                  <div className="flex items-center gap-1 text-amber-500">
                    <StarIcon fontSize="small" />
                    <span className="font-semibold text-gray-900">
                      {hotel.rating}
                    </span>
                  </div>

                  <span className="text-gray-400">•</span>

                  <div className="flex items-center gap-1 text-gray-600">
                    <PeopleIcon fontSize="small" />
                    <span>{hotel.bookings} bookings</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 my-6" />

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Location
              </h2>

              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <iframe
                  title="Hotel location map"
                  src={mapUrl}
                  className="w-full h-80"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetail;
