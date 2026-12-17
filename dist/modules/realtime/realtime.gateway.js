"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.realTimeGateway = exports.RealTimeGateway = void 0;
const socket_io_1 = require("socket.io");
const token_services_js_1 = require("../../common/services/token.services.js");
const domain_exception_js_1 = require("../../common/exception/domain.exception.js");
const realtime_services_js_1 = require("../../common/services/realtime.services.js");
const index_js_1 = require("../user/index.js");
const index_js_2 = require("../chat/index.js");
class RealTimeGateway {
    io;
    tokenService;
    realTimeService;
    userGateway;
    chatGateway;
    constructor() {
        this.userGateway = index_js_1.userGateway;
        this.chatGateway = index_js_2.chatGateway;
        this.tokenService = new token_services_js_1.TokenService();
        this.realTimeService = realtime_services_js_1.realTimeService;
    }
    authentication = async (socket, next) => {
        try {
            const authorization = socket.handshake?.auth.authorization ?? socket.handshake?.headers?.authorization;
            if (!authorization) {
                throw new domain_exception_js_1.UnAuthorizedException("you're not authenticated");
            }
            socket.data = await this.tokenService.decodeToken({ authorization });
            console.log({ userId: socket.data.user._id, socketId: socket.id });
            await this.realTimeService.addSocket({ userId: socket.data.user._id, socket: socket.id });
            next();
        }
        catch (error) {
            next(error);
        }
    };
    disconnect = async (socket) => {
        await this.realTimeService.removeSocket({ userId: socket.data.user._id, socket: socket.id });
        const connectedSockets = await this.realTimeService.getSocket({ userId: socket.data.user._id }) || [];
        if (!connectedSockets.length) {
            this.io.emit("offline", { userId: socket.data.user._id });
        }
    };
    initializeIo(httpServer) {
        this.io = new socket_io_1.Server(httpServer, { cors: { origin: "*" } });
        this.io.use(this.authentication);
        const tokenService = new token_services_js_1.TokenService();
        this.io.on("connection", async (socket) => {
            this.userGateway.registerEvents(socket, this.io);
            this.chatGateway.registerEvents(socket, this.io);
            socket.on("disconnect", async () => {
                await this.disconnect(socket);
            });
        });
    }
}
exports.RealTimeGateway = RealTimeGateway;
exports.realTimeGateway = new RealTimeGateway();
