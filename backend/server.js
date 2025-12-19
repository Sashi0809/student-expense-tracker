const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// import routes
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/expenseTracker")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// routes
app.use("/api/expenses", expenseRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running");
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
