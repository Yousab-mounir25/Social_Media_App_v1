"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userGateway = exports.UserGateway = void 0;
class UserGateway {
    constructor() { }
    registerEvents = (socket, io) => {
        socket.on("sayHi", (data, ack) => {
            console.log({ data });
            ack("Done✅");
            socket.emit("sayHiBack", "Hello from backend to F.E", (info) => {
                console.log({ info });
            });
        });
    };
}
exports.UserGateway = UserGateway;
exports.userGateway = new UserGateway();
