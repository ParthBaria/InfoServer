import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import newsRoutes from "./routes/news.js";
import admin from "firebase-admin";
import morgan from "morgan";


const app = express();
app.use(cors());
app.use(express.json());

app.use(morgan("dev"));

app.use("/api/news", newsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>{ console.log(`Server running on http://localhost:${PORT}`)
 console.log("Firebase app name:", admin.app().name);
});
