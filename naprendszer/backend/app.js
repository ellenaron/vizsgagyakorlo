import express from "express";
import cors from "cors";

export function createApp({ pool }) {
    const app = express();

    app.use(express.json());
    app.use(cors());

    app.get("/", (req, res) => {
        return res.status(200).json({ Hello: "World" });
    });

    app.get("/api/bolygok", (req, res) => {
        let sql = "SELECT * FROM bolygok";

        pool.query(sql, (err, result) => {
            if (err)
                return res.status(500).json({
                    err: "Hiba lépett fel a lekérdezés során.",
                    message: err,
                });

            return res.status(200).json(result);
        });
    });

    app.delete("/api/torles", (req, res) => {
        const bolygo_id = req.body.bolygo_id;

        let sql = "DELETE FROM bolygok WHERE bolygo_id = ?";
        pool.query(sql, [bolygo_id], (err, result) => {
            if (err)
                return res.status(500).json({
                    err: "Hiba lépett fel a lekérdezés során.",
                    message: err,
                });

            if (result.affectedRows === 0)
                return res
                    .status(404)
                    .json({ message: "Nincs ilyen bolygó az adatbázisban." });

            return res.status(200).json({ message: "Sikeres törlés" });
        });
    });

    app.post("/api/ujbolygo", (req, res) => {
        const kotelezoMezok = {
            neve: "A név",
            tipus_id: "A tipus azonosító",
            leiras: "A leírás",
            url: "Az url",
        };

        const data = req.body;

        for (const [mezo, felirat] of Object.entries(kotelezoMezok)) {
            if (!data[mezo])
                return res
                    .status(400)
                    .json({ message: `${felirat} megadása kötelező.` });
        }

        let sql = "SELECT MAX(id) AS max_id FROM bolygok";
        pool.query(sql, (err, result) => {
            if (err)
                return res.status(500).json({
                    err: "Hiba lépett fel a lekérdezéskor.",
                    message: err,
                });
            data.id = result.max_id + 1;
            sql = "INSERT INTO bolygok SET ?";
            pool.query(sql, data, (err, result) => {
                if (err)
                    return res.status(500).json({
                        err: "Hiba lépett fel a beszúráskor.",
                        message: err,
                    });

                return res
                    .status(201)
                    .json({ message: "Sikeres beszúrás.", result: result });
            });
        });
    });

    app.get("/api/tipusok", (req, res) => {
        let sql = "SELECT tipus_neve FROM bolygo_tipusok";

        pool.query(sql, (err, result) => {
            if (err)
                return res.status(500).json({
                    err: "Hiba történt a lekérdezés során.",
                    message: err,
                });

            return res.status(200).json(result);
        });
    });

    return app;
}
