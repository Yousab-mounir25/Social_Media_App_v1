import { Socket } from "socket.io";
import { HUser } from "../../DB/model/user.model.js";
import { JwtPayloadType } from "../services/token.services.js";



export interface IAuth{
    user:HUser,
    payload:JwtPayloadType
}


export interface IAuthSocket extends Socket{
    data:IAuth
}