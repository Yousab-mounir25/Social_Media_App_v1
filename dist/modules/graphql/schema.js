"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const index_js_1 = require("../user/index.js");
const index_js_2 = require("../post/index.js");
const query = new graphql_1.GraphQLObjectType({
    name: "Query",
    description: "betengan",
    fields: {
        ...index_js_1.userGQLSchema.registerQuery(),
        ...index_js_2.postGQLSchema.registerQuery(),
    }
});
const mutaion = new graphql_1.GraphQLObjectType({
    name: "mutation",
    description: "betengan",
    fields: {
        ...index_js_2.postGQLSchema.registerMutation(),
    }
});
exports.schema = new graphql_1.GraphQLSchema({
    query,
    mutation: mutaion
});
