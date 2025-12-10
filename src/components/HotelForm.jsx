import React, { useEffect, useState, useRef } from "react";
import { TextField, Snackbar, Alert } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { editHotel, setHotelList } from "../store/hotelSlice";
import hotelSchema from "./FormValidation";

const HotelForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const hotels = useSelector((state) => state.hotels.hotelList);

  const [imagePreview, setImagePreview] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: "",
  });
  const fileInputRef = useRef(null);

  const isEdit = Boolean(id);
  const existingHotel = isEdit
    ? hotels.find((h) => Number(h.id) === Number(id))
    : null;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(hotelSchema),
    defaultValues: {
      title: "",
      area: "Le Pondy",
      description: "",
      latitude: 0,
      longitude: 0,
      price: 0,
    },
  });

  useEffect(() => {
    if (existingHotel) {
      reset({
        title: existingHotel.title,
        area: existingHotel.area,
        description: existingHotel.description,
        latitude: existingHotel.latitude,
        longitude: existingHotel.longitude,
        price: existingHotel.price,
      });
      setImagePreview(existingHotel.imageUrl || "");
    }
  }, [existingHotel, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    const hotelData = {
      ...data,
      id: isEdit ? existingHotel.id : hotels.length + 1,
      imageUrl: imagePreview || existingHotel?.imageUrl || "",
      rating: existingHotel?.rating || 4.5,
      bookings: existingHotel?.bookings || 0,
    };

    dispatch(isEdit ? editHotel(hotelData) : setHotelList(hotelData));

    setSnackbar({
      open: true,
      severity: "success",
      message: `Hotel ${isEdit ? "updated" : "added"} successfully.`,
    });
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
    if (snackbar.severity === "success") navigate("/");
  };

  return (
    <div className="min-h-screen  py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
          <div className="bg-blue-400 px-8 py-6">
            <h2 className="text-3xl font-bold text-white">
              {isEdit ? "Edit Hotel" : "Add New Hotel"}
            </h2>
          </div>

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="p-8">
            <div className="mb-8 pb-8 border-b border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Hotel Image
              </label>
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  className="relative border-2 border-dashed border-gray-300 px-6 py-3 rounded-lg text-sm font-medium text-gray-700 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span className="flex items-center gap-2">
                    {imagePreview ? "Change Image" : "Upload Image"}
                  </span>
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {imagePreview && (
                  <div className="mt-6">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-64 h-48 object-cover rounded-xl border-2 border-gray-200 shadow-md"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField
                  label="Hotel Name"
                  fullWidth
                  size="small"
                  {...register("title")}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
                <TextField
                  label="Price (₹)"
                  fullWidth
                  type="number"
                  size="small"
                  {...register("price", { valueAsNumber: true })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField
                  label="Latitude"
                  fullWidth
                  type="number"
                  size="small"
                  {...register("latitude", { valueAsNumber: true })}
                  error={!!errors.latitude}
                  helperText={errors.latitude?.message}
                />
                <TextField
                  label="Longitude"
                  fullWidth
                  type="number"
                  size="small"
                  {...register("longitude", { valueAsNumber: true })}
                  error={!!errors.longitude}
                  helperText={errors.longitude?.message}
                />
              </div>

              <TextField
                label="Description"
                fullWidth
                multiline
                rows={4}
                size="small"
                {...register("description")}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </div>

            <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-400 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                {isEdit ? "Save Changes" : "Add Hotel"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default HotelForm;
