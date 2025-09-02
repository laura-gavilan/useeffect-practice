import { useEffect, useState } from "react"

export const AutoRefreshingClock = () => {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, []);


    return (
        <div>
            <h1>3.AutoRefreshingClock</h1>
            <p>{seconds}</p>
        </div>
    );
};