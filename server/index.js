const mongoose = require("mongoose");
const { createApp } = require("./app");

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/student_tracker")
  .then(() => console.log("MongoDB Connected"))
  .catch(() => console.log("MongoDB connection failed"));

const port = Number(process.env.PORT) || 3001;
createApp().listen(port, () => console.log(`Server running on port ${port}`));
