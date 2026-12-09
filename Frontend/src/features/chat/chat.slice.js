import { createSlice } from "@reduxjs/toolkit";


// chats = {
//     chatId:{
//         messages:[],
//         lastUpdated: "20202",
//         title: "widdd"
//     }
// };

const chatSlice = createSlice({
    name: "chatSlice",
    initialState: {
        chats: {},
        currentChatId: null,
        isLoading: false,
        error: null, 
    },
    reducers:{
        createNewChat: (state, action) => {
            const {chatId, title} = action.payload
            state.chats[chatId] = {
                id: chatId,
                title,
                messages: []
            }
        },
        addNewMessage: (state, action) => {
            const {chatId, content, role} = action.payload
            state.chats[chatId].messages.push({content, role});
        },
        setChats: (state, action)=>{
            state.chats = action.payload
        },
        setCurrentChatId: (state, action)=>{
            state.currentChatId = action.payload
        },
        setIsLoading: (state, action)=>{
            state.isLoading = action.payload
        },
        setError: (state, action)=>{
            state.error = action.payload
        }
    }
});

export const {setChats, setCurrentChatId, setIsLoading, setError, createNewChat, addNewMessage} = chatSlice.actions;
export default chatSlice.reducer;