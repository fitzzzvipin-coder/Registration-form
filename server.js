const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const port = 5000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/RegistrationD", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  password: String,
  role: String,
});

const Users = mongoose.model("Users", userSchema);

//  route
const registerRoute = require("./routes/REGISTER");
const loginRoute = require("./routes/LOGIN");

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
