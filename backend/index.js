require("express-async-errors");
require("dotenv").config();

const express = require("express");
const authRouter = require("./routes/auth");
const jobsRouter = require("./routes/jobs");
const errorHandler = require("./middlewares/errorHandler");
const notFound = require("./middlewares/notFound");
const connectDb = require("./db/connect");
const auth = require("./middlewares/authenticate");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/jobs", auth, jobsRouter);
app.use(notFound);
app.use(errorHandler);

const start = async () => {
  try {
    await connectDb(process.env.MONGO_URI);
    app.listen(3000, () => {
      console.log("Server is running.");
    });
  } catch (err) {
    console.log(err);
  }
};

start();
