import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import testimonialRoutes from "./routes/testimonials";
import ApppasswordRoutes from "./routes/Apppassword"

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/login", authRoutes);
app.use("/testimonials", testimonialRoutes);
app.use("/send-email", ApppasswordRoutes)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
