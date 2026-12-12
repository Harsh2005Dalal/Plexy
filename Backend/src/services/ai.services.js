import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, AIMessage, SystemMessage} from "@langchain/core/messages";
import { createAgent, tool } from "langchain";
import * as z from "zod";
import { searchInternet } from "./internet.services.js";
import { sendEmail } from "./mail.service.js";

const geminiModel = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
})

const searchInternetTool = tool(searchInternet, {
    name: "searchInternet",
    description: "Use this tool to get latest information or data from internet related to the user query",
    schema: z.object({
        query: z.string().describe("The search query to look up on internet")
    })

});

const emailTool = tool(
    sendEmail,
    {
        name: "emailTool",
        description: "Use this tool to send an email",
        schema: z.object({
            to: z.string().describe("Recipient's email address"),
            html: z.string().describe("The HTML content of the email"),
            subject: z.string().describe("The subject of the email")
        })
    }
)

const geminiAgent = createAgent({
    model: geminiModel,
    tools: [ searchInternetTool, emailTool ],
})


export async function generateResponse(messages) {

    const response = await geminiAgent.invoke({
        messages: messages.map(msg => {
            if (msg.role == "user"){
                return new HumanMessage(msg.content)
            }
            else if (msg.role == "ai"){
                return new AIMessage(msg.content);
            }
        })
    });

    return response.messages[response.messages.length-1].text;
}

export async function generateChatTitle(message) {
    const response = await geminiModel.invoke([
        new SystemMessage("You are a helpful assistant that generates concise and descriptive titles for chat conversations. User will provide you with 1st message of the convo and you will capture the essence of the conversation in 3-4 words. The title should be clear, relevant and engaging, giving users a quick understanding of the chat's topic."),
        new HumanMessage("Generate a title for a chat conversation based on the following message: "+message)
    ]);

    return response.text;
}