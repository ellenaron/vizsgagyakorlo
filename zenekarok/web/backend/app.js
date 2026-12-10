import express from "express";
import cors from "cors";

import dotenv from "dotenv";
dotenv.config();

export function createApp({ pool }) {
  const app = express();
  app.use(express.json());
  app.use(cors());

  app.get("/api/", (req, res) => {
    return res.status(200).json({ Hello: "World" });
  });

  app.get("/api/zenekar", (req, res) => {
    let sql = "SELECT * FROM zenekarok";
    pool.query(sql, (err, result) => {
      if (err)
        return res
          .status(500)
          .json({ message: "Adatbázis hiba lépett fel.", err: err });

      return res.status(200).json(result);
    });
  });

  return app;
}
