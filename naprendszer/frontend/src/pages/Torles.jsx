import { useState } from "react";
import { useMessage } from "../context/MessageContext";

function Torles() {
    const [id, setId] = useState(null);
    const API = import.meta.env.VITE_API_URL;
    const { setMessage, setVisible, setMessageType, messageId, setMessageId } = useMessage();

    async function handleDelete() {
        try {
            const res = await fetch(`${API}/api/torles`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            setMessage(data.message);
            setVisible(true);
            setMessageType("success");
            setMessageId(id => id + 1);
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
                Égitest törlése
            </h1>
            <label className="flex flex-col">
                Az égitest ID:
                <input
                    className="bg-taupe-100 mt-2 rounded-sm p-1"
                    type="text"
                    onChange={(e) => setId(e.target.value)}
                />
            </label>
            <div className="flex justify-center items-center">
                <button
                    className="px-20 py-2 bg-mist-500 rounded-sm text-taupe-100 hover:bg-mist-600 cursor-pointer"
                    onClick={handleDelete}
                >
                    Feltöltés
                </button>
            </div>
        </div>
    );
}

export default Torles;
