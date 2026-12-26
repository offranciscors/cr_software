import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Protección básica para uso personal
app.use("/api", (req, res, next) => {
  const token = req.header("x-api-token");
  if (process.env.API_TOKEN && token !== process.env.API_TOKEN) {
    return res.status(401).json({ error: "No autorizado" });
  }
  next();
});

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const col = client.db("guzsi_control").collection("cortes_diarios");

app.get("/api/estado/:fecha", async (req, res) => {
  const doc = await col.findOne({ fecha: req.params.fecha });
  res.json(doc || null);
});

app.put("/api/estado/:fecha", async (req, res) => {
  const { fecha } = req.params;
  const payload = {
    fecha,
    dealer: req.body.dealer || "009BN",
    updatedAt: new Date().toISOString(),
    data: req.body.data,
  };
  await col.updateOne({ fecha }, { $set: payload }, { upsert: true });
  res.json({ ok: true, updatedAt: payload.updatedAt });
});

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API activa en http://localhost:${port}`));
