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
        <div className="sm:columns-2 md:columns-3">
            {bolygok.map((b) => (
                <BolygoCard key={b.id} bolygo={b} />
            ))}
        </div>
    );
}

export default Bolygok;
