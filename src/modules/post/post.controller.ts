import { NextFunction, Request, Response, Router } from "express";
import { authentication } from "../../middleware/authentication.middleware.js";
import { responseFormatter } from "../../middleware/response.middleware.js";
import * as validators from './post.validation.js'
import { validation } from "../../middleware/validation.middleware.js";
import { IResponse } from "../../common/interface/success.interface.js";
import postService from "./post.service.js";
import { IPost } from "../../common/interface/post.interface.js";
import { uploadMiddleware } from "../../middleware/multer.middleware.js";
import { fileValidation, localFileUpload } from "../../common/utils/index.js";
import { StorageApproachEnum } from "../../common/enum/multer.enum.js";
import { ListPostDTO, ReactDTO, UpdatePostDTO } from "./DTO/post.dto.js";
import { IPaginate } from "../../common/interface/paginate.interface.js";
const router  =Router()

router.patch('/:postId' , 
    authentication(),
      uploadMiddleware({
            multerMiddleware:localFileUpload({storageApproach:StorageApproachEnum.DISK}).array("attachments",3),
            validation:fileValidation.image,
            customPath:"Post",
            isRequired:false
        }),
    validation(validators.updatePost),
    responseFormatter(
        async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPost>>=>{
            console.log({data:req.validate.body});
            
            const post = await postService.update(req.params as UpdatePostDTO['params'],req.validate.body, req.user , req.files as Express.Multer.File[])
            return {data:post}
        }
    )
)
router.post('/' , 
    authentication(),
      uploadMiddleware({
            multerMiddleware:localFileUpload({storageApproach:StorageApproachEnum.DISK}).array("attachments",3),
            validation:fileValidation.image,
            customPath:"Post",
            isRequired:false
        }),
    validation(validators.createPost),
    responseFormatter(
        async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPost>>=>{
            console.log({data:req.validate.body});
            
            const post = await postService.create(req.validate.body, req.user , req.files as Express.Multer.File[])
            return {data:post}
        }
    )
)

//get all posts
router.get('/' , 
    authentication(),
    validation(validators.list),
    responseFormatter(
        async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPaginate<IPost>>>=>{
            const post = await postService.list(req.user , req.validate.query as ListPostDTO['query'])
            return {data:post}
        }
    )
)

//Reaction
router.patch('/:postId/react' , 
    authentication(),
    validation(validators.react),
    responseFormatter(
        async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPost>>=>{
            const post = await postService.react(req.user , req.params as ReactDTO['params'] , req.validate.body)
            return {data:post}
        }
    )
)

//change react
// router.patch('/:postId/change-react' , 
//     authentication(),
//     validation(validators.react),
//     responseFormatter(
//         async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPost>>=>{
//             const post = await postService.changeReact(req.user , req.params as ReactDTO['params'] , req.validate.body)
//             return {data:post}
//         }
//     )
// )


// //Remove react
// router.delete('/:postId/remove-react' , 
//     authentication(),
//     validation(validators.react),
//     responseFormatter(
//         async (req:Request , res:Response , next:NextFunction):Promise<IResponse<IPost>>=>{
//             const post = await postService.removeReact(req.user , req.params as ReactDTO['params'] , req.validate.body)
//             return {data:post}
//         }
//     )
// )


export default router