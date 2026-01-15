import app from "./app"
import { connectDB } from "./config/db"
import { seedRoles } from "./config/seedroles";


const PORT = process.env.PORT || 6000;

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error);
    process.exit(1);
  }
};

seedRoles();
startServer();
