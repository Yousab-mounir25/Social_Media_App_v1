import { Server } from "socket.io";
import { IAuthSocket } from "../../../common/interface/auth.interface.js";
import { chatEvent, ChatEvent } from "./chat.events.js";

export class ChatGateway {
  private chatEvent :ChatEvent
  constructor() {
    this.chatEvent=chatEvent
  }

  registerEvents = (socket: IAuthSocket, io: Server) => {
    socket.on("sendMessage",async(data)=>{
      await this.chatEvent.sendMessage(data,socket,io)
    } );
  };
} 

export const chatGateway = new ChatGateway()