import { useEffect, useState } from "react";

export const MousePositionTracker = () => {
    const [position, setPosition] = useState({ x: 0, y: 0});

    useEffect(() => {
        const onMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", onMouseMove);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, []);


    return (
        <div>
            <h1>BONUS 1</h1>

            <p>
                Coordenadas: X: {position.x}, Y: {position.y}
            </p>
        </div>
    );
};