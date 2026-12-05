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
const router  =Router()

router.post('/' , 
    authentication(),
      uploadMiddleware({
            multerMiddleware:localFileUpload({storageApproach:StorageApproachEnum.DISK}).single("attachments"),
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


export default router