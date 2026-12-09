import { useMessage } from "../context/MessageContext";
import { useEffect } from "react";
import { X } from "lucide-react";

function Messagebox() {
    const { message, visible, setVisible, messageType, messageId } = useMessage();

    const messageStyles = {
        success: "bg-green-300 border-green-400",
        error: "bg-red-300 border-red-400",
        info: "bg-blue-300 border-blue-400",
    };

    useEffect(() => {
        if (!visible) return;
        const timer = setTimeout(() => {
            setVisible(false);
        }, 5000);
        return () => clearTimeout(timer);
    }, [messageId]);

    return (
        <div
            className={`z-20 absolute top-0 left-0 w-full justify-between items-center ${visible ? "flex" : "hidden"} ${messageStyles[messageType] ?? messageStyles.info} border-b-2 border-t-2`}
        >
            <p className="ml-4">{message}</p>
            <button
                className="p-4 hover:text-violet-600"
                onClick={() => setVisible(false)}
            >
                <X />
            </button>
        </div>
    );
}

export default Messagebox;
