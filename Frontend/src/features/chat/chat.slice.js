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
        addChats: (state, action) => {
            const { allChats } = action.payload
            state.chats = {
                ...state.chats,
                ...allChats
            };
        },
        addMessages: (state, action) => {
            const { currentChatId, allMessages } = action.payload;
            if (!state.chats[currentChatId]) return;

            state.chats[currentChatId].messages = allMessages;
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

export const {setChats, setCurrentChatId, setIsLoading, setError, createNewChat, addNewMessage, addMessages, addChats} = chatSlice.actions;
export default chatSlice.reducer;