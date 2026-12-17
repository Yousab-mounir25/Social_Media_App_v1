"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userEvent = exports.UserEvent = void 0;
const user_service_js_1 = __importDefault(require("../user.service.js"));
class UserEvent {
    userService;
    constructor() {
        this.userService = user_service_js_1.default;
    }
    profile = async (data, socket, io) => {
        try {
            console.log({ data });
            const profile = await this.userService.profile(socket.data.user);
            socket.emit("profile", profile);
        }
        catch (error) {
            socket.emit("custom_error", error);
        }
    };
}
exports.UserEvent = UserEvent;
exports.userEvent = new UserEvent();
