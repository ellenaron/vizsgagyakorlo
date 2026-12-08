import BolygoCard from "../components/BolygoCard";
import { useEffect, useState } from "react";
import { useMessage } from "../context/MessageContext";

function Bolygok() {
    const [bolygok, setBolygok] = useState([]);
    const { setMessage, setVisible, setMessageType } = useMessage();

    useEffect(() => {
        const fetchPlanets = async () => {
            try {
                const res = await fetch("http://localhost:8080/api/bolygok");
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 h-full overflow-y-auto m-5 mt-0">
            {bolygok.map((b) => (
                <BolygoCard key={b.id} bolygo={b} />
            ))}
        </div>
    );
}

export default Bolygok;
