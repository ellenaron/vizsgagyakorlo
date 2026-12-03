import type { Bolygo } from '../models/bolygo'

function BolygoKartya({ bolygo } : { bolygo: Bolygo}) {
    return (
        <div>
            <h1>{bolygo.nev}</h1>
            <p>Tömege: {bolygo.tomeg}</p>
        </div>
    )
}

export default BolygoKartya