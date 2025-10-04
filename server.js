import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Раздаём index.html и статические файлы
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Activity running at http://localhost:${PORT}`);
});
