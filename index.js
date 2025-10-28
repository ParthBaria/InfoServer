import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./routes/auth.js";
import newsRoutes from "./routes/news.js";
import firestoreRoutes from "./routes/firestore.js";
import admin from "firebase-admin";
import morgan from "morgan";


const app = express();
app.use(cors());
app.use(express.json());

app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/firestore", firestoreRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>{ console.log(`Server running on http://localhost:${PORT}`)
 console.log("Firebase app name:", admin.app().name);
});
