import { cacheService, CacheService } from "./cache.services.js";
import mongoose from "mongoose";


type UserIdType= mongoose.Types.ObjectId | string
export class RealTimeService{
    private cahceService:CacheService
    constructor(){
        this.cahceService=cacheService
    
    }


    key({userId}:{userId:UserIdType}){
        return `User:Socket:${userId.toString()}`
    }

    async addSocket({userId ,socket}:{userId:UserIdType , socket:string}){
        return this.cahceService.sAdd({key:this.key({userId}) , value:socket})
    }
    async removeSocket({userId ,socket}:{userId:UserIdType , socket:string}){
        return this.cahceService.sRem({key:this.key({userId}) , value:socket})
    }
    async getSocket({userId }:{userId:UserIdType}){
        return this.cahceService.sMembers({key:this.key({userId}) })
    }
    async hasSocket({userId }:{userId:UserIdType}){
        return this.cahceService.sCard({key:this.key({userId}) })
    }
    async removeSocketUser({userId }:{userId:UserIdType}){
        return this.cahceService.del({key:this.key({userId}) })
    }
   


}


export const realTimeService = new RealTimeService()