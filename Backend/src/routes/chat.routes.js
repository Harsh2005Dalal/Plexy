import { Router } from "express";
import { authUserMiddleware } from "../middlewares/auth.middleware.js";
import chatController from "../controllers/chat.controller.js";

const chatRouter = Router();

chatRouter.post('/message', authUserMiddleware, chatController.sendMessageController);

chatRouter.get("/", authUserMiddleware, chatController.getChatsController);

chatRouter.get("/:chatId/messages", authUserMiddleware, chatController.getMessagesController);

chatRouter.delete("/delete/:chatId", authUserMiddleware, chatController.deleteChatController);

export default chatRouter;