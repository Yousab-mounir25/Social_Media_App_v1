"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authentication_middleware_js_1 = require("../../middleware/authentication.middleware.js");
const response_middleware_js_1 = require("../../middleware/response.middleware.js");
const chat_service_js_1 = require("./chat.service.js");
const router = (0, express_1.Router)();
router.get('/', (0, authentication_middleware_js_1.authentication)(), (0, response_middleware_js_1.responseFormatter)(async (req, res, next) => {
    const messages = await chat_service_js_1.chatService.getOvoChat(req.user, req.query);
    return { data: messages };
}));
exports.default = router;
