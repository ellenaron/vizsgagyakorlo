import { createContext, useContext, useState } from "react";

const MessageContext = createContext(null);

export function MessageProvider({ children }) {
    const [message, setMessage] = useState(null);
    const [visible, setVisible] = useState(false);
    const [messageType, setMessageType] = useState(null);
    const [messageId, setMessageId] = useState(0);

    return (
        <MessageContext.Provider
            value={{
                message,
                setMessage,
                visible,
                setVisible,
                messageType,
                setMessageType,
                messageId,
                setMessageId
            }}
        >
            {children}
        </MessageContext.Provider>
    );
}

export function useMessage() {
    return useContext(MessageContext);
}
