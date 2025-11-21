import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import ownerSlice from "./ownerSlice";
import mapSlice from "./mapSlice";
export const store = configureStore({
  reducer: {
    //when we will write user:userSlice it means in userSelector as there is state.user where all the states of userSlice can be accessed
    user: userSlice,
    owner: ownerSlice, //   owner: ownerSlice   // owner is the name of the slice and ownerSlice is the reducer imported from ownerSlice.js
    map: mapSlice, //  map: mapSlice  // map is the name of the slice and mapSlice is the reducer imported from mapSlice.js
  },
});
