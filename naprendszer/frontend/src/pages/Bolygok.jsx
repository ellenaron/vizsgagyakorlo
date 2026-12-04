import BolygoCard from "../components/BolygoCard";
import { useEffect, useState } from "react";

function Bolygok() {
    const [bolygok, setBolygok] = useState([]);

    useEffect(() => {
        const handleDataFetch = async () => {
            try {
                const res = await fetch("http://localhost:8080/api/bolygok");
                if (!res.ok)
                    throw new Error(
                        "HTTP hiba történt. Státusz: " + res.status,
                    );
                const data = await res.json();
                setBolygok(data);
            } catch (err) {
                console.log(err);
            }
        };

        handleDataFetch();
    }, []);
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto h-full p-4">
            {bolygok.map((b) => (
                <BolygoCard key={b.id} bolygo={b} />
            ))}
        </div>
    );
}

export default Bolygok;
