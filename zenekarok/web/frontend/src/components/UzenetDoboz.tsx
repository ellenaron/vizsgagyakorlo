import { useEffect } from "react";
import { useUzenet } from "../context/UzenetContext";
import { X } from "lucide-react";

function UzenetDoboz() {
  const { uzenet, megjelenitve, setMegjelenitve } = useUzenet();

  const uzenetStilusok = {
    siker: "bg-green-300 border-green-400",
    hiba: "bg-red-300 border-red-400",
    info: "bg-blue-300 border-blue-400",
  };

  useEffect(() => {
    if (!megjelenitve) return;
    const timer = setTimeout(() => {
      setMegjelenitve(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [uzenet?.id]);

  return (
    <div
      className={`z-20 absolute top-0 left-0 w-full justify-between items-center ${megjelenitve ? "flex" : "hidden"} ${uzenetStilusok[uzenet?.tipus] ?? uzenetStilusok.info} border-b-2 border-t-2`}
    >
      <p className="ml-4">{uzenet.szoveg}</p>
      <button
        className="p-4 hover:text-taupe-100"
        onClick={() => setMegjelenitve(false)}
      >
        <X />
      </button>
    </div>
  );
}

export default UzenetDoboz;
