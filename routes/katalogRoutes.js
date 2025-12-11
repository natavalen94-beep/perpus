const express = require("express");
const { getKatalog } = require("../controllers/katalogController");
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const router = express.Router();

// Endpoint semua data
router.get("/", getKatalog);

// Endpoint detail buku berdasarkan judul
router.get("/:judul", (req, res) => {
  const judul = decodeURIComponent(req.params.judul);
  const filePath = path.join(__dirname, "../KATALOG_2014A.csv");
  let found = null;

  fs.createReadStream(filePath)
    .pipe(
      csv({
        separator: ";",
        mapHeaders: ({ header }) =>
          header.trim().toUpperCase().replace(/\./g, "").replace(/\s+/g, "_"),
      })
    )
    .on("data", (row) => {
      if (row.JUDUL_BUKU && row.JUDUL_BUKU.trim() === judul.trim()) {
        found = row;
      }
    })
    .on("end", () => {
      if (found) {
        res.json(found);
      } else {
        res.status(404).json({ error: "Buku tidak ditemukan" });
      }
    })
    .on("error", (err) => {
      res.status(500).json({ error: err.message });
    });
});

module.exports = router;
