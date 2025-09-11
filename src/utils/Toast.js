import {useEffect} from "react";

export default function Toast({message, severity, duration = 3000, onClose}) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [message, severity, duration, onClose]);

    return (
        <div className={`toast ${severity}`}>
            {message}
        </div>
    );
}