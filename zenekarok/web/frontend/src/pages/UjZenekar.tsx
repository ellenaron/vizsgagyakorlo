import { useState, useEffect } from "react";
import { type Stilus } from "../types/stilus";
import { useUzenet } from "../context/UzenetContext";
import { useNavigate } from "react-router";

function UjZenekar() {
  let navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL;
  const { setUzenet, setMegjelenitve } = useUzenet();
  const [stilusok, setStilusok] = useState<Stilus[] | null>(null);
  const [nev, setNev] = useState<string | null>(null);
  const [stilus_id, setStilus_id] = useState<number | null>(null);
  const [orszag, setOrszag] = useState<string | null>(null);
  const [varos, setVaros] = useState<string | null>(null);
  const [aktiv_evek, setAktiv_evek] = useState<string | null>(null);
  const [tagok, setTagok] = useState<string | null>(null);
  const [legsikeresebb_album, setLegsikeresebb_album] = useState<string | null>(
    null,
  );
  const [kep_url, setKep_url] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTipusok() {
      try {
        const res = await fetch(`${API}/stilusok`);
        const data = await res.json();
        console.log(data);
        if (!res.ok) throw new Error(data.message);
        setStilusok(data);
      } catch (err) {
        setUzenet({
          id: Date.now(),
          szoveg: err instanceof Error ? err.message : "Ismeretlen hiba",
          tipus: "hiba",
        });
        setMegjelenitve(true);
      }
    }

    fetchTipusok();
  }, []);

  async function uploadZenekar() {
    try {
      const res = await fetch(`${API}/ujzenekar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nev,
          stilus_id,
          orszag,
          varos,
          aktiv_evek,
          tagok,
          legsikeresebb_album,
          kep_url,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setUzenet({
        id: Date.now(),
        szoveg: data.message,
        tipus: "siker"
      });
      setMegjelenitve(true);
      navigate("/");
    } catch (err) {
      setUzenet({
        id: Date.now(),
        szoveg: err instanceof Error ? err.message : "Ismeretlen hiba",
        tipus: "hiba"
      });
      setMegjelenitve(true);
    }
  }

  return (
    <div className="flex flex-col p-5 pt-0 space-y-3">
      <h1 className="text-2xl text-center font-bold">
        Egy új együttes rögzítése
      </h1>
      <label className="flex flex-col">
        Az együttes neve:
        <input
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          type="text"
          onChange={(e) => setNev(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        A zenekar stílusa:
        <select
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          onChange={(e) => setStilus_id(Number(e.target.value))}
        >
          <option value="">–– Válassz ––</option>
          {stilusok?.map((s) => (
            <option key={s.id} value={s.id}>
              {s.stilus_neve}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col">
        Az együttes országa:
        <input
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          type="text"
          onChange={(e) => setOrszag(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        Az együttes Városa:
        <input
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          type="text"
          onChange={(e) => setVaros(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        Aktív évek:
        <input
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          type="text"
          onChange={(e) => setAktiv_evek(e.target.value.replace("-", "–"))}
          placeholder="xxxx-xxxx"
        />
      </label>
      <label className="flex flex-col">
        Tagok:
        <textarea
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          rows={4}
          onChange={(e) => setTagok(e.target.value)}
        ></textarea>
      </label>
      <label className="flex flex-col">
        Legsikeresebb album:
        <input
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          type="text"
          onChange={(e) => setLegsikeresebb_album(e.target.value)}
        />
      </label>
      <label className="flex flex-col">
        Az együttesről készült fénykép linkje:
        <input
          className="bg-taupe-100 rounded-sm p-2 mt-2"
          type="text"
          onChange={(e) => setKep_url(e.target.value)}
        />
      </label>
      <button className="bg-gray-500 hover:bg-gray-600 text-taupe-100 block mx-auto cursor-pointer px-4 py-2 rounded-sm" onClick={uploadZenekar}>
        Feltöltés
      </button>
    </div>
  );
}

export default UjZenekar;
