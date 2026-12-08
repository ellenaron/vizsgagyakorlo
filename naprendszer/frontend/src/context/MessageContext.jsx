import { createContext, useContext, useState } from "react";

const MessageContext = createContext(null);

export function MessageProvider({ children }) {
    const [message, setMessage] = useState(null);
    const [visible, setVisible] = useState(false);
    const [messageType, setMessageType] = useState(null);

    return (
        <MessageContext.Provider
            value={{
                message,
                setMessage,
                visible,
                setVisible,
                messageType,
                setMessageType,
            }}
        >
            {children}
        </MessageContext.Provider>
    );
}

export function useMessage() {
    return useContext(MessageContext);
}
