import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hotelList: [],
};

export const hotelSlice = createSlice({
  name: "hotels",
  initialState,
  reducers: {
    setHotelList: (state, action) => {
      state.hotelList.push(action.payload);
      localStorage.setItem("hotels", JSON.stringify(state.hotelList));
    },
    setAllHotels: (state, action) => {
      state.hotelList = action.payload;
    },
    deleteHotel: (state, action) => {
      const id = action.payload;
      state.hotelList = state.hotelList.filter((hotel) => hotel.id !== id);
      localStorage.setItem("hotels", JSON.stringify(state.hotelList));
    },
    editHotel: (state, action) => {
      const updated = action.payload;
      state.hotelList = state.hotelList.map((hotel) =>
        hotel.id === updated.id ? updated : hotel
      );
      localStorage.setItem("hotels", JSON.stringify(state.hotelList));
    },
  },
});

export const { setHotelList, deleteHotel, setAllHotels, editHotel } =
  hotelSlice.actions;

export default hotelSlice.reducer;
