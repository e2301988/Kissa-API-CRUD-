const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'kissa-api ok' });
});

app.listen(PORT, () => {
  console.log(`Kissa-API käynnissä osoitteessa http://localhost:${PORT}`);
});
