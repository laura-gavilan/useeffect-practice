import { useEffect, useState } from "react";

export const CounterPreview = () => {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    useEffect(() => {
        setText(`Current count: ${count}`);
    }, [count]);

    return (
        <div>
            <h1>2.CounterPreview</h1>
            <button onClick={() => setCount(count + 1)}>
                Incrementar
            </button>

            <p>{text}</p>
        </div>
    );
};