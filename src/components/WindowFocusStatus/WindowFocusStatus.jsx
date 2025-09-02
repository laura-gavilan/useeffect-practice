import { useEffect, useState } from "react";

export const WindowFocusStatus = () => {
    const [focus, setFocus] = useState(false);

    useEffect(() => {
        const handleFocus = () => setFocus(true);
        const handleBlur = () => setFocus(false);

        window.addEventListener("focus", handleFocus);
        window.addEventListener("blur", handleBlur);

        return () => {
            window.removeEventListener("focus", handleFocus);
            window.removeEventListener("blur", handleBlur);
        };
    }, []);

    return (
        <div>
            <h1>8.WindowFocusStatus</h1>

            <p>
                {focus
                    ? "App is Active"
                    : "App is Inactive"}
            </p>
        </div>
    );
};