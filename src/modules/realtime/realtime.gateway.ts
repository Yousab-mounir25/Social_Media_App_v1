import { Server, Socket } from "socket.io";
import { Server as httpServerType } from "node:http";
import { TokenService } from "../../common/services/token.services.js";
import { UnAuthorizedException } from "../../common/exception/domain.exception.js";
import { IAuthSocket } from "../../common/interface/auth.interface.js";
import { realTimeService, RealTimeService } from "../../common/services/realtime.services.js";
import { userGateway, UserGateway } from "../user/index.js";
import { chatGateway, ChatGateway } from "../chat/index.js";

export class RealTimeGateway {
  private io!: Server;
  private tokenService: TokenService;
  private realTimeService :RealTimeService
  private userGateway:UserGateway
  private chatGateway:ChatGateway
  constructor() {
    this.userGateway = userGateway
    this.chatGateway = chatGateway
    this.tokenService = new TokenService();
    this.realTimeService=realTimeService
  }
  authentication = async (socket: Socket, next: Function) => {
      try {
        const authorization = socket.handshake?.auth.authorization ?? socket.handshake?.headers?.authorization
        if (!authorization) {
          throw new UnAuthorizedException("you're not authenticated");
        }
        socket.data = await this.tokenService.decodeToken({ authorization });
        console.log({ userId: socket.data.user._id, socketId: socket.id });
        await this.realTimeService.addSocket({userId:socket.data.user._id , socket:socket.id})
        next();
      } catch (error) {
        next(error);
      }
    }

    disconnect =async(socket:IAuthSocket)=>{
        await this.realTimeService.removeSocket({userId:socket.data.user._id , socket:socket.id})
        const connectedSockets =await this.realTimeService.getSocket({userId:socket.data.user._id}) || []
        if(!connectedSockets.length){
            this.io.emit("offline" ,{userId:socket.data.user._id})
        }
      }

  initializeIo(httpServer: httpServerType) {
    this.io = new Server(httpServer, { cors: { origin: "*" } });
    this.io.use(this.authentication);
    const tokenService = new TokenService();
    this.io.on("connection", async (socket: IAuthSocket) => {

    this.userGateway.registerEvents(socket , this.io)
    this.chatGateway.registerEvents(socket , this.io)

      socket.on("disconnect",async()=>{
        await this.disconnect(socket)
      })

    });
  }
}


export const realTimeGateway = new RealTimeGateway()
