import express from "express";
import dotenv from "dotenv";
import userRoutes from "./modules/user/user.routes"
import roleRoutes from "./modules/role/role.routes"
import productRoutes from "./modules/prod/prod.routes"
import cartItemRoutes from "./modules/cartitem/cartitem.routes"

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/products" , productRoutes)
app.use("/api/cartitem" , cartItemRoutes)
export default app;
