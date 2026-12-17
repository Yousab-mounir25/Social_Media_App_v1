import { Server } from "socket.io";
import { IAuthSocket } from "../../../common/interface/auth.interface.js";
import { chatService, ChatService } from "../chat.service.js";
import { CacheService } from "../../../common/services/cache.services.js";
import { realTimeService, RealTimeService } from "../../../common/services/realtime.services.js";

export class ChatEvent {
    private chatService:ChatService
    private realTimeService:RealTimeService
  constructor() {
    this.chatService = chatService
    this.realTimeService = realTimeService
  }

  sendMessage = async ({content ,sendTo}:{content:string ,sendTo:string}, socket: IAuthSocket, io: Server) => {
    try {
          
          const result = await this.chatService.sendMessage({content ,sendTo}, socket.data.user)
          const senderIds =await this.realTimeService.getSocket({userId:socket.data.user._id})
          const receiverIds =await this.realTimeService.getSocket({userId:sendTo})
          if(senderIds?.length){
            io.to(senderIds).emit("successMessage",{content ,sendTo})
          }
          if(receiverIds?.length){
            socket.to(receiverIds).emit("newMessage",{content ,from:socket.data.user })
          }
    } catch (error) {
        socket.emit("custom_error" ,error)
    }
  };
}

export const chatEvent = new ChatEvent();
