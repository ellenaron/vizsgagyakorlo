import { type ZenekarKartyaProps } from "../types/zenekarKartyaProps";
import { useUzenet } from "../context/UzenetContext";

function ZenekarKartya({ zenekar }: ZenekarKartyaProps) {
  const { setUzenet, setMegjelenitve } = useUzenet();

  function calculateAktivEvek() {
    const temp: string[] = zenekar.aktiv_evek.split("–");
    if (temp[1] === "napjainkig") temp[1] = String(new Date().getFullYear());
    setUzenet({
      id: Date.now(),
      szoveg: `Az aktív évek száma: ${Number(temp[1]) - Number(temp[0])}`,
      tipus: "info",
    });
    setMegjelenitve(true);
  }

  return (
    <div className="p-1 bg-taupe-100">
      <div className="flex justify-between bg-gray-500 px-3 py-3 text-taupe-100">
        <p className="font-medium">{zenekar.nev}</p>
        <p>{zenekar.stilus_nev}</p>
      </div>
      <ul className="space-y-3 px-3 my-3">
        <li>Származási helye: {zenekar.orszag}</li>
        <li>Aktív évek: {zenekar.aktiv_evek}</li>
        <li>Tagok: {zenekar.tagok}</li>
        <li>Legismertebb album: {zenekar.legsikeresebb_album}</li>
      </ul>
      <div className="p-3">
        <img
          className="w-full"
          src={zenekar.kep_url}
          alt={`Egy kép a következő együttesről: ${zenekar.nev}`}
        />
      </div>
      <hr className="border-neutral-400" />
      <button
        onClick={calculateAktivEvek}
        className="border border-gray-500 text-gray-500 px-5 py-3 rounded-sm block mx-auto my-3 hover:bg-gray-500 hover:text-taupe-100 cursor-pointer"
      >
        Aktív évek
      </button>
    </div>
  );
}

export default ZenekarKartya;
