import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
})


export async function generateResponse(messages) {
    const response = await model.invoke(messages.map(msg=>{
        if(msg.role == "user") return new HumanMessage(msg.content);
        else return new AIMessage(msg.content);
    }));

    return response.text;
}

export async function generateChatTitle(message) {
    const response = await model.invoke([
        new SystemMessage("You are a helpful assistant that generates concise and descriptive titles for chat conversations. User will provide you with 1st message of the convo and you will capture the essence of the conversation in 3-4 words. The title should be clear, relevant and engaging, giving users a quick understanding of the chat's topic."),
        new HumanMessage("Generate a title for a chat conversation based on the following message: "+message)
    ]);

    return response.text;
}