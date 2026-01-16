import express from "express";
import dotenv from "dotenv";
import userRoutes from "./modules/user/user.routes"
import roleRoutes from "./modules/role/role.routes"
import productRoutes from "./modules/prod/prod.routes"
import cartRoutes from "./modules/cart/cart.routes"

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/products" , productRoutes)
app.use("/api/cart" , cartRoutes)

export default app;
