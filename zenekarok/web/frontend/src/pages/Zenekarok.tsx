import { useEffect, useState } from "react";
import type { Zenekar } from "../types/zenekar";
import { useUzenet } from "../context/UzenetContext";
import ZenekarKartya from "../components/ZenekarKartya";

function Zenekarok() {
  const API = import.meta.env.VITE_API_URL;
  const [zenekarok, setZenekarok] = useState<Zenekar[] | null>(null);
  const [toltes, setToltes] = useState<boolean>(true);
  const { setUzenet, setMegjelenitve } = useUzenet();

  useEffect(() => {
    async function fetchZenekarok() {
      try {
        const res = await fetch(`${API}/zenekar`);
        const data = await res.json();
        console.log(data);
        if (!res.ok) throw new Error(data.message);
        setZenekarok(data);
      } catch (err) {
        setUzenet({
          id: Date.now(),
          szoveg: err instanceof Error ? err.message : "Ismeretlen hiba",
          tipus: "hiba",
        });
        setMegjelenitve(true);
      } finally {
        setToltes(false);
      }
    }

    fetchZenekarok();
  }, []);

  return (
    <div className="p-5 pt-0 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 items-start">
      {toltes
        ? "Töltés..."
        : zenekarok?.map((item) => (
            <ZenekarKartya key={item.id} zenekar={item} />
          ))}
    </div>
  );
}

export default Zenekarok;
