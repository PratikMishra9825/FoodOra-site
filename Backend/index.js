import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./Config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./Routes/auth.routes.js";
import userRouter from "./Routes/user.routes.js";
import cors from "cors";
import shopRouter from "./Routes/shop.routes.js";
import itemRouter from "./Routes/item.routes.js";
import orderRouter from "./Routes/order.routes.js";
const app = express();

const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/shop", shopRouter);
app.use("/api/item", itemRouter);
app.use("/api/order", orderRouter);

app.listen(port, () => {
  connectDB();
  console.log(`Server is running on port ${port}`);
});
