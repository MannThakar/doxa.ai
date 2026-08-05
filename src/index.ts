import express from "express";
import { API_PREFIX } from "./utils/constant";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(express.json());

//Authentication Routes
app.use(`${API_PREFIX}/auth`, authRoutes);

//Scraper Routes

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
