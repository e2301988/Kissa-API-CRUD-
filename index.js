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

app.get("/cats/breed/:breed", (req, res) => {
 const cats = readCats();
 const breedParam = req.params.breed.toLowerCase();

 const filtered = cats.filter(
   c => c.breed && c.breed.toLowerCase() === breedParam
 );

 res.json(filtered);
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

app.put("/cats/:id", (req, res) => {
 const cats = readCats();
 const id = req.params.id;

 const catIndex = cats.findIndex(c => c.id == id);

 if (catIndex === -1) {
   return res.status(404).json({ error: "Kissaa ei löytynyt" });
 }

 const existingCat = cats[catIndex];

 const updatedCat = {
   ...existingCat,
   ...req.body,
   id: existingCat.id
 };

 cats[catIndex] = updatedCat;
 writeCats(cats);

 res.json(updatedCat);
});

app.delete("/cats/:id", (req, res) => {
 const cats = readCats();
 const id = req.params.id;

 const catIndex = cats.findIndex(c => c.id == id);

 if (catIndex === -1) {
   return res.status(404).json({ error: "Kissaa ei löytynyt" });
 }

 cats.splice(catIndex, 1);
 writeCats(cats);

 res.status(204).send();
});

app.listen(PORT, () => {
 console.log(`Kissa-API käynnissä osoitteessa http://localhost:${PORT}`);
});