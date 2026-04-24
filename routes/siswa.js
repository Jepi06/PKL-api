import express from "express";
import pool from "../db.js";

const router = express.Router();

// GET semua siswa
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM siswa ORDER BY id DESC");
  res.json(result.rows);
});

// POST siswa
router.post("/", async (req, res) => {
  const { nama, kelas, jurusan } = req.body;
  const result = await pool.query(
    "INSERT INTO siswa (nama, kelas, jurusan) VALUES ($1,$2,$3) RETURNING *",
    [nama, kelas, jurusan],
  );
  res.json(result.rows[0]);
});

// PUT siswa
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nama, kelas, jurusan } = req.body;

  const result = await pool.query(
    "UPDATE siswa SET nama=$1, kelas=$2, jurusan=$3 WHERE id=$4 RETURNING *",
    [nama, kelas, jurusan, id],
  );

  res.json(result.rows[0]);
});

// DELETE siswa
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM siswa WHERE id=$1", [id]);
  res.json({ message: "Siswa dihapus" });
});

export default router;
