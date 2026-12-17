import { NextFunction, Request, Response, Router } from "express";
import { authentication } from "../../middleware/authentication.middleware.js";
import { responseFormatter } from "../../middleware/response.middleware.js";
import { chatService } from "./chat.service.js";
import { ListPostDTO } from "../post/DTO/post.dto.js";
import { IResponse } from "../../common/interface/success.interface.js";
import { IPaginate } from "../../common/interface/paginate.interface.js";
import { HChatMessage } from "../../DB/model/chatMessage.model.js";


const router = Router()

router.get('/',
    authentication(),
    responseFormatter(
        async(req:Request , res:Response , next:NextFunction):Promise<IResponse<IPaginate<HChatMessage>>>=>{
            const messages= await chatService.getOvoChat(req.user , req.query as unknown as ListPostDTO['query'] & {friendId:string} )
            return {data:messages}
        }
    )
)


export  default router