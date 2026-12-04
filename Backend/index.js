import 'dotenv/config';
import readline from 'readline/promises';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { createAgent, HumanMessage, tool } from 'langchain';
import { sendEmail } from './src/services/mail.service.js';
import * as z from "zod";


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
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

const agent = createAgent({
    model: gemini,
    tools: [emailTool]
});

const messages = [];

while(true){
    const userInput = await rl.question("You: ");
    if(userInput == "exit"){
        break;
    }

    messages.push(new HumanMessage(userInput));
    const response = await agent.invoke({messages});

    messages.push(response.messages[response.messages.length-1]);

    console.log("AI: ", response.messages[response.messages.length-1].content);
}

rl.close();