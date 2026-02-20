import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import app from "./app.js";
import mongoose from "mongoose";

const PORT = process.env.PORT || 4000;

mongoose
  .connect(process.env.MONGO_URI, { dbName: "CareerConnect" })
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err.message);
    process.exit(1);
  });
