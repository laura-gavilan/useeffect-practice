import { useState, useEffect } from "react";

export const LocalStorageSync = () => {
    const [text, setText] = useState("");


    useEffect(() => {
        const saved = localStorage.getItem("LocalStorageSync") || "";
        setText(saved);
    }, []);


    useEffect(() => {
        localStorage.setItem("LocalStorageSync", text);
    }, [text]);

    return (
        <div>
            <h1>BONUS 2</h1>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Escribe algo..."
            />
        </div>
    );
};
