const fs = require("fs");
const csv = require("csv-parser");
const path = require("path");

const getKatalog = (req, res) => {
  const results = [];
  const filePath = path.join(__dirname, "../KATALOG_2014A.csv");

  fs.createReadStream(filePath)
  .pipe(
    csv({
      separator: ";", // kalau pakai ; sebagai pemisah
      mapHeaders: ({ header }) =>
        header
          .trim()
          .toUpperCase()
          .replace(/\./g, "")
          .replace(/\s+/g, "_"),
    })
  )

    .on("data", (row) => {
      if (row.JUDUL_BUKU && row.JUDUL_BUKU.trim() !== "") {
        results.push(row);
      }
    })
    .on("end", () => {
      console.log("Contoh data:", results[0]); // cek hasil bersih
      res.json(results);
    })
    .on("error", (err) => {
      res.status(500).json({ error: err.message });
    });
};

module.exports = { getKatalog };
