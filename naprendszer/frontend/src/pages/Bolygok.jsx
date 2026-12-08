import BolygoCard from "../components/BolygoCard";
import { useEffect, useState } from "react";
import { useMessage } from "../context/MessageContext";

function Bolygok() {
    const [bolygok, setBolygok] = useState([]);
    const { setMessage, setVisible, setMessageType } = useMessage();
    const API = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const fetchPlanets = async () => {
            try {
                const res = await fetch(`${API}/api/bolygok`);
                if (!res.ok)
                    throw new Error(
                        "HTTP hiba történt. Státusz: " + res.status,
                    );
                const data = await res.json();
                setBolygok(data);
            } catch (err) {
                setMessage(err.message ? err.message : err);
                setVisible(true);
                setMessageType("error");
            }
        };

        fetchPlanets();
    }, []);
    return (
        <div className="h-full overflow-y-auto p-5 pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {bolygok.map((b) => (
                    <BolygoCard key={b.id} bolygo={b} />
                ))}
            </div>
        </div>
    );
}

export default Bolygok;
