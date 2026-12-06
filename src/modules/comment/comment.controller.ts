import { NextFunction, Request, Response, Router } from "express";
import { authentication } from "../../middleware/authentication.middleware.js";
import { responseFormatter } from "../../middleware/response.middleware.js";
import * as validators from './comment.validation.js'
import { validation } from "../../middleware/validation.middleware.js";
import { IResponse } from "../../common/interface/success.interface.js";
import {commentService} from "./comment.service.js";
import { uploadMiddleware } from "../../middleware/multer.middleware.js";
import { fileValidation, localFileUpload } from "../../common/utils/index.js";
import { StorageApproachEnum } from "../../common/enum/multer.enum.js";
import { IPaginate } from "../../common/interface/paginate.interface.js";
import { IComment } from "../../common/interface/comment.interface.js";
import { ListCommentDTO, ReactDTO, UpdateCommentDTO } from "./DTO/comment.dto.js";
const router  =Router()



//update comment
// router.patch('/:postId' , 
//     authentication(),
//       uploadMiddleware({
//             multerMiddleware:localFileUpload({storageApproach:StorageApproachEnum.DISK}).array("attachments",3),
//             validation:fileValidation.image,
//             customPath:"Post",
//             isRequired:false
//         }),
//     validation(validators.updateComment),
//     responseFormatter(
//         async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IComment>>=>{
//             console.log({data:req.validate.body});
            
//             const post = await commentService.update(req.params as UpdateCommentDTO['params'],req.validate.body, req.user , req.files as Express.Multer.File[])
//             return {data:post}
//         }
//     )
// )

//create comment
router.post('/' , 
    authentication(),
      uploadMiddleware({
            multerMiddleware:localFileUpload({storageApproach:StorageApproachEnum.DISK}).array("attachments",3),
            validation:fileValidation.image,
            customPath:"Comment",
            isRequired:false
        }),
    validation(validators.createComment),
    responseFormatter(
        async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IComment>>=>{
            console.log({data:req.validate.body});
            
            const post = await commentService.create(req.validate.body, req.user , req.files as Express.Multer.File[])
            return {data:post}
        }
    )
)

//reply
router.post('/reply' , 
    authentication(),
      uploadMiddleware({
            multerMiddleware:localFileUpload({storageApproach:StorageApproachEnum.DISK}).array("attachments",3),
            validation:fileValidation.image,
            customPath:"Comment",
            isRequired:false
        }),
    validation(validators.createReply),
    responseFormatter(
        async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IComment>>=>{
            console.log({data:req.validate.body});
            
            const post = await commentService.reply(req.validate.body, req.user , req.files as Express.Multer.File[])
            return {data:post}
        } 
    )
)

//get all commnets
// router.get('/' , 
//     authentication(),
//     validation(validators.list),
//     responseFormatter(
//         async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPaginate<IComment>>>=>{
//             const post = await commentService.list(req.user , req.validate.query as ListCommentDTO['query'])
//             return {data:post}
//         }
//     )
// )

//Reaction
// router.patch('/:commentId/react' , 
//     authentication(),
//     validation(validators.react),
//     responseFormatter(
//         async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IComment>>=>{
//             const post = await commentService.react(req.user , req.params as ReactDTO['params'] , req.validate.body)
//             return {data:post}
//         }
//     )
// )
    

export default router