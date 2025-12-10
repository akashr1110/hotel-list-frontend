import { Add, DeleteOutline, EditOutlined } from "@mui/icons-material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Alert, Snackbar, Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { deleteHotel } from "../store/hotelSlice";
import { useDispatch } from "react-redux";
import { useState } from "react";
const HotelCardList = ({ hotels }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const handleClick = (id) => {
    navigate(`/hotel/${id}`);
  };
 const handleDelete = (e, id) => {
    e.stopPropagation();
    dispatch(deleteHotel(id));
    setSnackbar({
      open: true,
      message: "Hotel deleted successfully!",
      severity: "success",
    });
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex justify-end">
        <button
          className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md text-sm hover:bg-blue-600 hover:text-white transition cursor-pointer flex items-center gap-1"
          onClick={() => navigate("/hotel/add")}
        >
          <Add fontSize="small" /> Add
        </button>
      </div>
      {hotels.map((item) => (
        <div
          key={item.id}
          className="flex flex-col sm:flex-row bg-white rounded-xl shadow hover:shadow-xl transition p-4 gap-4"
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full sm:w-40 h-40 object-cover rounded-lg"
          />

          <div className="flex-1 flex flex-col gap-2">
            <div className="flex justify-between">
              <h2 className="text-lg font-semibold">{item.title}</h2>

              <div className="text-right">
                <p className="text-lg font-bold text-gray-800">₹{item.price}</p>
              </div>
            </div>

            <p className="text-sm text-gray-500">
              <StarBorderIcon className="relative -top-0.5 text-yellow-500" />
              {item.rating} · {item.bookings} bookings
            </p>

            <p className="text-sm text-gray-600">{item.description}</p>

            <div className="flex justify-between mt-auto">
              <div className="flex items-center gap-2 mt-auto">
                <Tooltip title="Edit" arrow>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/hotel/${item.id}/edit`);
                    }}
                    className="p-2 rounded hover:bg-gray-200 transition cursor-pointer"
                  >
                    <EditOutlined className="text-gray-600" />
                  </button>
                </Tooltip>
                <Tooltip title="Delete" arrow>
                  <button
                    onClick={(e) => handleDelete(e, item.id)}
                    className="p-2 rounded hover:bg-gray-200 transition cursor-pointer"
                  >
                    <DeleteOutline className="text-gray-600" />
                  </button>
                </Tooltip>
              </div>

              <button
                className="bg-blue-400 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-500 transition cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick(item.id);
                }}
              >
                View
              </button>
            </div>
          </div>
        </div>
      ))}
       <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default HotelCardList;
