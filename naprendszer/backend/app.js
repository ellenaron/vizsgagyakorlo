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
        let sql =
            "SELECT b.bolygo_id, b.neve, t.tipus_neve, b.tomeg, b.egyenlitori_sugar, b.holdak_szama, b.nap_tavolsag, b.fold_tavolsag, b.leiras, b.url FROM bolygok b INNER JOIN bolygo_tipusok t on b.tipus_id = t.tipus_id";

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
        const bolygo_id = req.body.id;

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
            tipusId: "A tipus azonosító",
            leiras: "A leírás",
            url: "Az url",
        };

        const data = req.body;
        console.log(req.body);

        for (const [mezo, felirat] of Object.entries(kotelezoMezok)) {
            if (!data[mezo])
                return res
                    .status(400)
                    .json({ message: `${felirat} megadása kötelező.` });
        }

        let sql = "SELECT MAX(bolygo_id) AS max_id FROM bolygok";
        pool.query(sql, (err, result) => {
            if (err)
                return res.status(500).json({
                    err: "Hiba lépett fel a lekérdezéskor.",
                    message: err,
                });
            sql = "INSERT INTO bolygok VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            pool.query(
                sql,
                [
                    result[0].max_id + 1,
                    data.neve,
                    data.tipusId,
                    data.tomege,
                    data.sugar,
                    data.holdak,
                    data.napTav,
                    data.foldTav,
                    data.leiras,
                    data.url,
                ],
                (err, result) => {
                    if (err)
                        return res.status(500).json({
                            err: "Hiba lépett fel a beszúráskor.",
                            message: err,
                        });

                    return res
                        .status(201)
                        .json({ message: "Sikeres beszúrás", result: result });
                },
            );
        });
    });

    app.get("/api/tipusok", (req, res) => {
        let sql = "SELECT * FROM bolygo_tipusok";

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
