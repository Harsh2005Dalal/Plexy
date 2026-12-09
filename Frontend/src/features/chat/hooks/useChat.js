import { initializeSocketConnection } from "../service/chat.socket";
import { sendMessage, getChats, getMessages, deletChat} from "../service/chat.api";
import { setChats, setError, setIsLoading, setCurrentChatId, createNewChat, addNewMessage } from "../chat.slice";
import { useDispatch } from "react-redux";

export function useChat(){

    const dispatch = useDispatch();

    async function handleSendMessage({message, chatId}){
        dispatch(setIsLoading(true));
        const data = await sendMessage({message, chatId});

        const {aiMessage, chat: receivedChatId, title} = data;
        // dispatch(setChats((prev)=>{
        //     return {
        //         ...prev, 
        //         [receivedChatId]: {
        //             title: title,
        //             messages: [{content: message, role: "user"}, {content: aiMessage, role: "ai"}]
        //         }
        //     }
        // }))
        if(!chatId){
            dispatch(createNewChat({chatId: receivedChatId, title: title}));
        }
        dispatch(addNewMessage({chatId: receivedChatId, content: message, role: "user"}));
        dispatch(addNewMessage({chatId: receivedChatId, content: aiMessage, role: "ai"}));

        dispatch(setCurrentChatId(receivedChatId));
        dispatch(setIsLoading(false));
    }

    return {
        initializeSocketConnection,
        handleSendMessage
    }
}