import { HUser } from "../../DB/model/user.model.js";
import { bearerAuth } from "../../middleware/authentication.middleware.js";
import { TokenTypeEnum } from "../enum/security.enum.js";
import { JwtPayloadType } from "../services/token.services.js";



export const getGQLAuthenticationCredentials = async(ctx:any):Promise<{user:HUser , payload:JwtPayloadType}>=>{
        
        const {user , payload} = ctx.req.raw
        return {user , payload}
}

export const GQLAuthentication = async({ctx , tokenType=TokenTypeEnum.ACCESS}:{ctx:any , tokenType?:TokenTypeEnum}):Promise<{user:HUser , payload:JwtPayloadType}>=>{
        await bearerAuth({req:ctx.req})
        const {user , payload} = ctx.req
        return {user , payload}
}