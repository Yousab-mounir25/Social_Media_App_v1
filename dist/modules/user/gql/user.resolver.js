"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userResolver = exports.UserResolver = void 0;
const gqlAuth_js_1 = require("../../../common/utils/gqlAuth.js");
const user_service_js_1 = __importDefault(require("../user.service.js"));
class UserResolver {
    userService;
    constructor() {
        this.userService = user_service_js_1.default;
    }
    welcome = (parent, args, ctx) => {
        return { name: args.name };
    };
    profile = async (parent, args, ctx) => {
        const { user } = await (0, gqlAuth_js_1.getGQLAuthenticationCredentials)(ctx);
        return user;
    };
}
exports.UserResolver = UserResolver;
exports.userResolver = new UserResolver();
