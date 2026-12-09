import { useState, useEffect } from "react";
import { useMessage } from "../context/MessageContext";
import { useNavigate } from "react-router";

function UjBolygo() {
    const [tipusok, setTipusok] = useState([]);
    const [tipusId, setTipusId] = useState(null);
    const [neve, setNeve] = useState(null);
    const [tomege, setTomege] = useState(null);
    const [sugar, setSugar] = useState(null);
    const [holdak, setHoldak] = useState(null);
    const [napTav, setNapTav] = useState(null);
    const [foldTav, setFoldTav] = useState(null);
    const [leiras, setLeiras] = useState(null);
    const [url, setUrl] = useState(null);
    const { setMessage, setVisible, setMessageType, messageId, setMessageId } = useMessage();
    const API = import.meta.env.VITE_API_URL;
    let navigate = useNavigate();
    useEffect(() => {
        async function fetchTypes() {
            try {
                const res = await fetch(`${API}/api/tipusok`);
                if (!res.ok)
                    throw new Error(
                        res.message
                    );
                const data = await res.json();
                setTipusok(data);
            } catch (err) {
                setMessage(err.message ? err.message : err);
                setVisible(true);
                setMessageType("error");
                setMessageId(id => id + 1);
            }
        }

        fetchTypes();
    }, []);
    async function handleUpload() {
        try {
            const res = await fetch(`${API}/api/ujbolygo`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tipusId,
                    neve,
                    tomege,
                    sugar,
                    holdak,
                    napTav,
                    foldTav,
                    leiras,
                    url,
                }),
            });
            const data = await res.json();
            if (!res.ok)
                throw new Error(
                    data.message
                );
            setMessage(data.message);
            setVisible(true);
            setMessageType("success");
            setMessageId(id => id + 1);
            navigate("/");
        } catch (err) {
            setMessage(err.message ? err.message : err);
            setVisible(true);
            setMessageType("error");
            setMessageId(id => id + 1);
        }
    }
    return (
        <div className="h-full space-y-3 overflow-y-auto p-5 pt-0">
            <h1 className="text-center text-2xl font-medium">
                Új égitest rögzítése
            </h1>
            <label className="flex flex-col">
                Égitest típusa:
                <select
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    value={tipusId}
                    onChange={(e) => setTipusId(e.target.value)}
                >
                    <option value="">-- Válassz --</option>
                    {tipusok.map((t) => (
                        <option key={t.tipus_id} value={t.tipus_id}>
                            {t.tipus_neve}
                        </option>
                    ))}
                </select>
            </label>
            <label className="flex flex-col">
                Égitest neve:
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setNeve(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Tömege:
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setTomege(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Sugara az egyenlítőnél
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setSugar(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Holdak száma:
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setHoldak(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Távolság a naptól
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setNapTav(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Távolság a földtől:
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setFoldTav(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Főbb tudnivaló az égitestről
                <textarea
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    rows={4}
                    onChange={(e) => setLeiras(e.target.value)}
                />
            </label>
            <label className="flex flex-col">
                Az égitestről készült fénykép linkje
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setUrl(e.target.value)}
                />
            </label>
            <div className="w-full flex justify-center items-center">
                <button
                    className="px-20 py-2 bg-mist-500 rounded-sm text-taupe-100 hover:bg-mist-600 cursor-pointer"
                    onClick={handleUpload}
                >
                    Feltöltés
                </button>
            </div>
        </div>
    );
}

export default UjBolygo;
