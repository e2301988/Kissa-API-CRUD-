const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

function readCats() {
  const data = fs.readFileSync("./cats.json", "utf8");
  return JSON.parse(data);
}

function writeCats(cats) {
  fs.writeFileSync("./cats.json", JSON.stringify(cats, null, 2));
}

app.get("/health", (req, res) => {
  res.json({ status: "kissa-api ok" });
});

app.get("/cats", (req, res) => {
  const cats = readCats();
  res.json(cats);
});

app.get("/cats/:id", (req, res) => {
  const cats = readCats();
  const cat = cats.find(c => c.id == req.params.id);

  if (!cat) {
    return res.status(404).json({ error: "Kissaa ei löytynyt" });
  }

  res.json(cat);
});

app.post("/cats", (req, res) => {
  const cats = readCats();
  const newCat = req.body;

  if (!newCat.name || !newCat.breed || !newCat.age) {
    return res.status(400).json({ error: "Nimi, rotu ja ikä ovat pakollisia." });
  }

  const maxId = cats.length > 0 ? Math.max(...cats.map(c => c.id)) : 0;
  newCat.id = maxId + 1;

  cats.push(newCat);

  writeCats(cats);

  res.status(201).json(newCat);
});

app.listen(PORT, () => {
  console.log(`Kissa-API käynnissä osoitteessa http://localhost:${PORT}`);
});
