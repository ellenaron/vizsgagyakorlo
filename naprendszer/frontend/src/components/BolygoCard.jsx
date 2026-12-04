import React from "react";

function BolygoCard(props) {
    return (
        <div className="m-2 p-4 border-2 border-taupe-200 shadow-sm rounded-md">
            <h1>{props.bolygo.neve}</h1>
            <ul>
                <li>Tömeg: {props.tomeg}</li>
                <li>Egyenlítöri sugara: {props.bolygo.egyenlitori_suagr}</li>
                <li>Holdak száma: {props.bolygo.holdak_szama}</li>
                <li>Nap távolság: {props.bolygo.nap_tavolsag}</li>
                <li>Föld távolság: {props.bolygo.fold_tavolsag}</li>
            </ul>
            <p>{props.bolygo.leiras}</p>
            <img
                src={props.bolygo.url}
                alt={`Egy kép a ${props.bolygo.neve}-ről.`}
            />
            <button className="bg-red-500 hover:bg-red-600 shadow-sm">
                Törlés
            </button>
        </div>
    );
}

export default BolygoCard;
