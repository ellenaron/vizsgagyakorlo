import React from "react";

function BolygoCard(props) {
    return (
        <div className="bg-taupe-100 p-1 flex flex-col justify-evenly">
            <div className="flex justify-between items-center bg-mist-500 text-sky-200 px-4 py-3">
                <h1 className="">{props.bolygo.neve}</h1>
                <p>{props.bolygo.tipus_neve}</p>
            </div>
            <ul className="list-inside space-y-5 p-5">
                <li>Tömeg: {props.bolygo.tomeg}</li>
                <li>Egyenlítöri sugara: {props.bolygo.egyenlitori_sugar}</li>
                <li>Holdak száma: {props.bolygo.holdak_szama}</li>
                <li>Nap távolság: {props.bolygo.nap_tavolsag}</li>
                <li>Föld távolság: {props.bolygo.fold_tavolsag}</li>
            </ul>
            <p className="px-5">{props.bolygo.leiras}</p>
            <img
                src={props.bolygo.url}
                alt={`Egy kép a ${props.bolygo.neve}-ről.`}
                className="aspect-square m-5"
            />
            <hr className="border-mist-500" />
            <button className="mt-5 p-4 border border-mist-500 rounded-sm w-full cursor-pointer hover:bg-mist-500 hover:text-taupe-100">
                Az odautazáshoz szükséges idő
            </button>
        </div>
    );
}

export default BolygoCard;
