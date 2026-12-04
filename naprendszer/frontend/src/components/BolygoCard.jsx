import React from "react";

function BolygoCard(props) {
    return (
        <div className="p-4 border-2 border-taupe-200 shadow-sm rounded-md box-border">
            <h1 className="text-lg font-medium">{props.bolygo.neve}</h1>
            <hr className="my-2 border border-taupe-200" />
            <ul className="list-disc list-inside">
                <li>Tömeg: {props.bolygo.tomeg}</li>
                <li>Egyenlítöri sugara: {props.bolygo.egyenlitori_sugar}</li>
                <li>Holdak száma: {props.bolygo.holdak_szama}</li>
                <li>Nap távolság: {props.bolygo.nap_tavolsag}</li>
                <li>Föld távolság: {props.bolygo.fold_tavolsag}</li>
            </ul>
            <hr className="my-2 border border-taupe-200" />
            <p>{props.bolygo.leiras}</p>
            <hr className="my-2 border border-taupe-200" />
            <img
                src={props.bolygo.url}
                alt={`Egy kép a ${props.bolygo.neve}-ről.`}
                className="w-full rounded-md shadow-sm"
            />
            <hr className="my-2 border border-taupe-200" />
            <div className="flex justify-end">
                <button className="bg-red-500 hover:bg-red-600 shadow-sm px-4 py-2 rounded-md text-taupe-100">
                    Törlés
                </button>
            </div>
        </div>
    );
}

export default BolygoCard;
