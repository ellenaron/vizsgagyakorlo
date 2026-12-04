import { useEffect, useState } from "react";

function Hozzaad() {
    const [typeId, setTypeId] = useState(null);
    const [nev, setNev] = useState(null);
    const [tomeg, setTomeg] = useState(null);
    const [sugar, setSugar] = useState(null);
    const [holdak, setHoldak] = useState(null);
    const [napTav, setNapTav] = useState(null);
    const [foldTav, setFoldTav] = useState(null);
    const [leiras, setLeiras] = useState(null);
    const [url, setUrl] = useState(null);
    const [data, setData] = useState(null);

    useEffect(() => {
        async function handleTypeLoading() {
            try {
                const res = await fetch("http://localhost:8080/api/tipusok");
                if (!res.ok) throw new Error("HTTP hiba történt. Státusz: " + res.status);
                const data = res.json();
                setData(data);
            } catch (err) {
                console.log(err);
            }
        }
    }, []);

    async function handleUpload() {
        try {
            const res = await fetch("http://localhost:8080/api/ujbolygo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({})
            })
            if (!res.ok) throw new Error("HTTP hiba történt. Státusz: " + res.status);
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <div className='p-4 border border-taupe-200 rounded-md shadow-sm'>
            <h1 className='text-lg font-medium'>Hozzáadás</h1>

            <div className='flex justify-end'>
                <button className='px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md shadow-sm text-taupe-200'>Feltöltés</button>
            </div>
        </div>
    )
}

export default Hozzaad