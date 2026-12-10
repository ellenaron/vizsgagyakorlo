import { useEffect } from "react";
import { useUzenet } from "../context/UzenetContext";
import { X } from "lucide-react";

function UzenetDoboz() {
  const { uzenet, megjelenitve, setMegjelenitve } = useUzenet();

  useEffect(() => {
    if (!megjelenitve) return;
    const timer = setTimeout(() => {
      setMegjelenitve(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [uzenet?.id]);

  return (
    <div className="absolute">
      <p>{uzenet?.szoveg}</p>
      <button onClick={() => setMegjelenitve(false)}><X /></button>
    </div>
  );
}

export default UzenetDoboz;
