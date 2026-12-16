import { getGQLAuthenticationCredentials } from "../../../common/utils/gqlAuth.js"
import userService,{ UserService } from "../user.service.js"


// GraphQl controller --> it will handle auth,validation ===> then enter me to the service
export class UserResolver{
    private userService : UserService
    constructor(){
        this.userService = userService
    }

    welcome=(parent:unknown , args:{name:string} , ctx:any)=>{
        return {name:args.name}
    }
    profile=async (parent:unknown , args:{name:string} , ctx:any)=>{
        const {user} = await getGQLAuthenticationCredentials(ctx)
        return user
    }


}


export const userResolver = new UserResolver()