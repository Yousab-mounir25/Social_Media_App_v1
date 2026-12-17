import { Server } from "socket.io";
import { IAuthSocket } from "../../../common/interface/auth.interface.js";
import userService, { UserService } from "../user.service.js";

export class UserEvent {
    private userService:UserService
  constructor() {
    this.userService = userService
  }

  profile = async (data: any, socket: IAuthSocket, io: Server) => {
    try {
      console.log({ data });
      const profile = await this.userService.profile(socket.data.user)
      socket.emit("profile", profile);

    } catch (error) {
        socket.emit("custom_error" ,error)
    }
  };
}

export const userEvent = new UserEvent();
