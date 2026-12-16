"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLValidation = exports.validation = void 0;
const security_enum_js_1 = require("../common/enum/security.enum.js");
const domain_exception_js_1 = require("../common/exception/domain.exception.js");
const gql_exception_js_1 = require("../common/exception/gql.exception.js");
const validation = (schema) => {
    return (req, res, next) => {
        const lang = Number(req.headers['accept-language'] ?? security_enum_js_1.LanguageEnum.EN);
        console.log({ lang });
        const validationResult = schema(lang).safeParse({
            body: req.body,
            query: req.query,
            params: req.params,
            files: req.files,
            file: req.file
        });
        console.log({ v: validationResult.data });
        if (!validationResult.success) {
            throw new domain_exception_js_1.BadRequestException("Validation Error", validationResult.error.issues);
        }
        req.validate = validationResult.data;
        next();
    };
};
exports.validation = validation;
const GQLValidation = async (schema, args, ctx) => {
    const lang = Number(ctx.req.headers['accept-language'] ?? security_enum_js_1.LanguageEnum.EN);
    const validationResult = schema(lang).safeParse(args);
    if (!validationResult.success) {
        throw (0, gql_exception_js_1.toGQLError)(new domain_exception_js_1.BadRequestException("validation error", validationResult.error.issues));
    }
    return validationResult.data;
};
exports.GQLValidation = GQLValidation;
