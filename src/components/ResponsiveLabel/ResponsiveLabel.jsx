import { useEffect, useState } from "react";


export const ResponsiveLabel = () => {
    const [mobile, setMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setMobile(window.innerWidth < 768);
        };
        handleResize();

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);


    return (
        <div>
            <h1>4.ResponsiveLabel</h1>
            {mobile ? "Mobile layout" : "Desktop layout"}
        </div>
    );
};