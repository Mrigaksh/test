import express from "express";
import dotenv from "dotenv";
import userRoutes from "./modules/user/user.routes"
import roleRoutes from "./modules/role/role.routes"
import productRoutes from "./modules/prod/prod.routes"
import cartItemRoutes from "./modules/cartitem/cartitem.routes"
import ordersRoutes from "./modules/orders/orders.routes";
import paymentRoutes from "./modules/payment/payment.routes";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Ecomm API is running 🚀"
  });
});

app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/products" , productRoutes)
app.use("/api/cartitem" , cartItemRoutes)
app.use("/api/orders" , ordersRoutes)
app.use("/api/payments" , paymentRoutes)
export default app;
