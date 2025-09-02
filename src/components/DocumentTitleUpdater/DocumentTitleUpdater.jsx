import { useEffect, useState } from "react";

export const DocumentTitleUpdater = () => {
    const [title, setTitle] = useState("");

    useEffect(() => {
        document.title = title || "UseEffect";
    }, [title]);

    return (
        <div>
            <h1>BONUS 3</h1>
            
            <input 
            type="text"
            value={title}
            placeholder="Escribe un título"
            onChange={(e) => setTitle(e.target.value)} />
        </div>
    );
};