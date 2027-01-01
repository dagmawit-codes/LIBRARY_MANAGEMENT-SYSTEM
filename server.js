require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// POST and PUT need a JSON object that isn't empty
app.use((req, res, next) => {
  const needsBody = ["POST", "PUT"].includes(req.method);
  const body = req.body;
  if (
    needsBody &&
    (!body || Array.isArray(body) || Object.keys(body).length === 0)
  ) {
    return res
      .status(400)
      .json({ message: "Send a JSON object in the request body" });
  }
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Library Management System API is running" });
});

app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/members", require("./routes/memberRoutes"));

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
};

startServer();
