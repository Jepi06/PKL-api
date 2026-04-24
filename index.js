import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import siswaRoutes from "./routes/siswa.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/siswa", siswaRoutes);

app.get("/", (req, res) => {
  res.send("PKL API jalan 🚀");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});
