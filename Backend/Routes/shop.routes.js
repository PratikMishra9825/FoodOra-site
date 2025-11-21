import express from "express";
import isAuth from "../Middlewares/isAuth.js";
import {
  createEditShop,
  getMyShop,
  getShopByCity,
} from "../Controllers/shop.controller.js";
import { upload } from "../Middlewares/multer.js";

const shopRouter = express.Router();

shopRouter.post("/create-edit", isAuth, upload.single("image"), createEditShop); // isAuth middleware to protect the route and createEditShop controller to create or edit shop details // upload.single("image") is to upload a single image with the key "image" from the request body

shopRouter.get("/get-my", isAuth, getMyShop); // isAuth middleware to protect the route and getMyShop controller to get the shop details of the logged in user

shopRouter.get("/current", isAuth, getMyShop); // to get the shop of the logged in user

shopRouter.get("/get-by-city/:city", isAuth, getShopByCity);

export default shopRouter;
