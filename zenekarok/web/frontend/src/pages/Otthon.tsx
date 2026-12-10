import rocknroll from "../assets/rocknroll.png";
import { Link } from "react-router";

function Otthon() {
  return (
    <div className="p-5 pt-0 h-full">
      <div
        className="h-full bg-center bg-no-repeat bg-cover flex flex-col justify-between"
        style={{ backgroundImage: `url(${rocknroll})` }}
      >
        <h1 className="bg-neutral-500 text-taupe-100 text-6xl text-center pt-10 pb-2">
          A rock zene nagy csapatai
        </h1>
        <div className="flex flex-col gap-4 w-full sm:flex-row">
          <Link
            to="/zenekarok"
            className="bg-neutral-500 w-full p-2 text-taupe-100 font-bold text-center rounded-sm hover:bg-neutral-600"
          >
            Együttesek adatai
          </Link>
          <Link
            to="/hozzaadasZenekar"
            className="bg-neutral-500 w-full p-2 text-taupe-100 font-bold text-center rounded-sm hover:bg-neutral-600"
          >
            Együttesek adatainak felvétele
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Otthon;
