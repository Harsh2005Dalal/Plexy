import { generateResponse, generateChatTitle } from "../services/ai.services.js";
import chatModel from "../models/chat.model.js"
import messageModel from "../models/message.model.js"

async function sendMessageController(req, res){

    const { message } = req.body;
    let {chatId} = req.body;
    let title = null;
    let chat = null;

    
    if(!chatId){
        title = await generateChatTitle(message);
        chat = await chatModel.create({
            user: req.user.id,
            title,
        })
        chatId = chat._id;
    }
    
    const userMessage = await messageModel.create({
        chat: chatId,
        content: message,
        role: "user"
    });
    
    const messages = await messageModel.find({chat: chatId}).sort({createdAt: 1});
    const response = await generateResponse(messages) ;

    const aiMessage = await messageModel.create({
        chat: chatId,
        content: response,
        role: "ai"
    });

    return res.status(200).json({
        aiMessage: response,
        success: true,
        chat: chatId,
        title: title
    })

}

async function getChatsController(req, res){
    const userId = req.user.id;

    const chats = await chatModel.find({user: userId}).sort({createdAt: -1});
    
    return res.status(200).json({
        message: "Chat Fetched Successfully",
        chats,
        success: true
    });
}

async function getMessagesController(req, res){
    const { chatId } = req.params;

    const chat = await chatModel.findOne({ _id: chatId, user: req.user.id });

    if(!chat){
        return res.status(404).json({
            message: "Chat not found",
            success: false
        })
    }


    const messages = await messageModel.find({chat: chatId}).sort({createdAt: 1});

    return res.status(200).json({
        message: "Messages Fetched Successfully",
        chatMessages: messages,
        success: true
    });
}

async function deleteChatController(req, res){
    
    const { chatId } = req.params;

    const chat = await chatModel.findOne({ _id: chatId, user: req.user.id });

    if(!chat){
        return res.status(404).json({
            message: "Chat not found",
            success: false
        })
    }

    await messageModel.deleteMany({
        chat: chatId
    })

    return res.status(200).json({
        message: "Chat deleted successfully",
        success: true
    })


}

export default {sendMessageController, getChatsController, getMessagesController, deleteChatController};