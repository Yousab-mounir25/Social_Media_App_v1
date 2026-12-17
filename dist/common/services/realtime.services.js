"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.realTimeService = exports.RealTimeService = void 0;
const cache_services_js_1 = require("./cache.services.js");
class RealTimeService {
    cahceService;
    constructor() {
        this.cahceService = cache_services_js_1.cacheService;
    }
    key({ userId }) {
        return `User:Socket:${userId.toString()}`;
    }
    async addSocket({ userId, socket }) {
        return this.cahceService.sAdd({ key: this.key({ userId }), value: socket });
    }
    async removeSocket({ userId, socket }) {
        return this.cahceService.sRem({ key: this.key({ userId }), value: socket });
    }
    async getSocket({ userId }) {
        return this.cahceService.sMembers({ key: this.key({ userId }) });
    }
    async hasSocket({ userId }) {
        return this.cahceService.sCard({ key: this.key({ userId }) });
    }
    async removeSocketUser({ userId }) {
        return this.cahceService.del({ key: this.key({ userId }) });
    }
}
exports.RealTimeService = RealTimeService;
exports.realTimeService = new RealTimeService();
