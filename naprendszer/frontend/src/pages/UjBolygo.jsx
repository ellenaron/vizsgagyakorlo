import { useState, useEffect } from "react";

function UjBolygo() {
    useEffect(() => {
        const fetchTypes = async () => {
            try {
                
            } catch (err) {
                
            }
        }
    })
    const [ tipusId, setTipusId ] = useState();
    return (
        <div className="h-full overflow-y-auto">
            <label>
                Égitest típusa:
                <select value={tipusId} onChange={(e) => setTipusId(e.target.value)}>
                    <option value="">-- Válassz --</option>

                </select>
            </label>
        </div>
    );
}

export default UjBolygo;
