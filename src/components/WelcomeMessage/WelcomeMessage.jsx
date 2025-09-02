import { useEffect, useState } from "react";

export const WelcomeMessage = () => {
    const [time, setTime] = useState("");

    useEffect(() => {
        const actual = new Date();
        const formatedTime = actual.toLocaleString();
        setTime(formatedTime);
    }, []);

    return (
        <div>
            <h1>1.WelcomeMessage</h1>
            <h2>¡Bienvenidx!</h2>
            <p> {time}</p>
        </div>
    )
};