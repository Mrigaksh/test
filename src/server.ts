import app from "./app"
import { connectDB } from "./config/db"
import { seedRoles } from "./config/seedroles";


const PORT = parseInt(process.env.PORT || "3000", 10);

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Start server
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error);
    process.exit(1);
  }
};

seedRoles();
startServer();
