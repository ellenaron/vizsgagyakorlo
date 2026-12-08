import solarsystem from "../assets/solarsystem.jpg";
import { Link } from "react-router";

function Home() {
    return (
        <div className="p-5 pt-0 h-full">
            <div
                className="h-full bg-center bg-no-repeat bg-cover flex flex-col justify-between relative"
                style={{ backgroundImage: `url(${solarsystem})` }}
            >
                <h1 className="text-2xl text-taupe-100 bg-taupe-100/30 p-1 pt-10">
                    A naprendszer bolygói
                </h1>
                <div className="flex flex-col p-5 space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
                    <Link
                        to="/torles"
                        className=" w-full bg-mist-500 text-taupe-100 p-1 rounded-sm text-center hover:bg-mist-600"
                    >
                        Égitest törlése
                    </Link>
                    <Link
                        to="/ujbolygo"
                        className="w-full bg-mist-500 text-taupe-100 p-1 rounded-sm text-center hover:bg-mist-600"
                    >
                        Új égitest rögzítése
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Home;
