import { createSlice } from "@reduxjs/toolkit";

const mapSlice = createSlice({
  name: "map",
  initialState: {
    location: {
      lat: null,
      lon: null,
    },
    address: null,
  }, //state is use to access the initialState values of setUserData
  reducers: {
    setLocation: (state, action) => {
      // to set the location(lat,lon) in the map slice //
      const { lat, lon } = action.payload;
      state.location.lat = lat;
      state.location.lon = lon;
    },
    setAddress: (state, action) => {
      // to set the address in the map slice //
      state.address = action.payload;
    },
  },
});

export const { setLocation, setAddress } = mapSlice.actions; // named export
export default mapSlice.reducer; // default export
