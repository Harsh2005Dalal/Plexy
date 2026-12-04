import { Server } from "socket.io"

let io;

export function initSocket(httpServer){

    if (io) {
        throw new Error("Socket.IO already initialized");
    }
    
    io = new Server(httpServer, {
        cors: {
            origin: "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    console.log("Socket.io server is running");

    io.on("connection", (socket)=>{
        console.log("A user has connected: ", socket.id);
    })
}

export function getIO(){
    if(!io){
        throw new Error("Socket.io not initialized");
    }

    return io;
}