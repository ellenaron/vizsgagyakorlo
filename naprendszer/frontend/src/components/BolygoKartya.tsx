import type { Bolygo } from '../models/bolygo';
import { useErrMess } from './Contexts';

function BolygoKartya({ bolygo }: { bolygo: Bolygo }) {
    const { setErrMess } = useErrMess();
    async function handleTorles() {
        try {
            const res = await fetch('http://localhpst:8080/api/torles', {
                method: 'DELETE',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: bolygo.id })
            });
            if (!res.ok) throw new Error("Hiba történt a törlés során.");
        } catch (err) {
            console.error(err);
            setErrMess(err);
        }
    }
    return (
        <div>
            <h1>{bolygo.nev}</h1>
            <ul>
                <li>Tömege: {bolygo.tomeg}</li>
                <li>Egyenlítöri sugara: {bolygo.egyenlitori_sugar}</li>
                <li>Holdak száma: {bolygo.holdak_szama}</li>
                <li>Nap távolsága: {bolygo.nap_tavolsag}</li>
                <li>Föld távolsága: {bolygo.fold_tavolsag}</li>
            </ul>
            <p>{bolygo.leiras}</p>
            <img src={bolygo.url} alt={`Kép a ${bolygo.nev}-ról.`} />
            <button onClick={handleTorles}>Törlés</button>
        </div>
    );
}

export default BolygoKartya;
