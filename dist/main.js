"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const modules_1 = require("./modules");
const index_1 = require("./middleware/index");
const config_js_1 = require("./config.js");
const connection_db_js_1 = require("./DB/connection.db.js");
const index_js_1 = require("./modules/user/index.js");
const cors_1 = __importDefault(require("cors"));
const notification_services_js_1 = require("./common/services/notification.services.js");
const graphql_1 = require("graphql");
const express_2 = require("graphql-http/lib/use/express");
const app = (0, express_1.default)();
(0, connection_db_js_1.bootstrapDB)(app, config_js_1.PORT);
app.use('/assets', express_1.default.static('./assets'));
app.use((0, cors_1.default)(), express_1.default.json());
app.use('/auth', modules_1.authenticationController);
app.use('/user', index_js_1.userController);
app.use('/post', modules_1.postController);
app.use('/comment', modules_1.commentController);
const schema = new graphql_1.GraphQLSchema({
    query: new graphql_1.GraphQLObjectType({
        name: "ay_haga",
        description: "betengan",
        fields: {
            sayHi: {
                type: graphql_1.GraphQLString,
                resolve: () => {
                    return "betengan mekhalll";
                }
            },
            welcome: {
                type: new graphql_1.GraphQLObjectType({ name: "welcome_age", fields: { age: { type: graphql_1.GraphQLInt } } }),
                resolve: () => {
                    return { age: 20 };
                }
            }
        }
    })
});
app.all('/graphql', (0, express_2.createHandler)({ schema }));
app.all('/', (req, res, next) => {
    return res.status(200).json({ message: "Done" });
});
app.all('/ayHaga', async (req, res, next) => {
    return res.status(200).json({ message: "Done" });
});
app.post('/send-notification', async (req, res, next) => {
    const token = req.body.token;
    await notification_services_js_1.notificationService.sendNotification({
        token,
        notification: {
            title: "Test8000",
            body: "ay hagaaaa"
        }
    });
    console.log({ token });
    return res.status(200).json({ message: "Done" });
});
app.use(index_1.globalErrorHandling);
