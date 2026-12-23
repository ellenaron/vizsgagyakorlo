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
    let sql = "SELECT z.*, (SELECT stilus_neve FROM stilusok s WHERE id = z.stilus_id) as stilus_nev FROM zenekarok z";
    pool.query(sql, (err, result) => {
      if (err)
        return res
          .status(500)
          .json({ message: "Adatbázis hiba lépett fel.", err: err });

      return res.status(200).json(result);
    });
  });

  app.post("/api/ujzenekar", (req, res) => {
    const kotelezoMezok = {
      nev: "A név",
      stilus_id: "A stílus",
    };

    const data = req.body ?? {};
    for (const [mezo, felirat] of Object.entries(kotelezoMezok)) {
      if (!data[mezo])
        return res
          .status(400)
          .json({ message: `${felirat} megadása kötelező` });
    }

    let sql = "SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM zenekarok";
    pool.query(sql, (err, result) => {
      if (err)
        return res
          .status(500)
          .json({ message: "Adatbázis hiba lépett fel.", err: err });

      const nextId = result[0].nextId;
      data.id = nextId;

      sql = "INSERT INTO zenekarok SET ?";
      pool.query(sql, [data], (err, result) => {
        if (err)
          return res
            .status(500)
            .json({ message: "Adatbázis hiba lépett fel.", err: err });

        return res
          .status(201)
          .json({ message: "Sikeres beszúrás.", id: nextId });
      });
    });
  });

  app.get("/api/stilusok", (req, res) => {
    let sql = "SELECT * FROM stilusok";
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
