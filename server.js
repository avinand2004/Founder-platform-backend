const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
// const helmet = require("helmet");
// const morgan = require("morgan");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const startupRoutes = require("./routes/startupRoutes");
const teamApplicationRoutes = require("./routes/teamApplicationRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
// app.use(helmet());
// app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);
app.use("/api/startups", startupRoutes);
app.use("/api/team-applications", teamApplicationRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});