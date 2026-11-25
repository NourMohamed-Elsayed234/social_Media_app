"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.genrateCompare = exports.genrateHash = void 0;
const env_service_js_1 = require("../../config/env.service.js");
const bcrypt_1 = __importDefault(require("bcrypt"));
const genrateHash = async ({ plainText, Salt = env_service_js_1.env.Salt }) => {
    let hashData = await bcrypt_1.default.hash(plainText, Number(Salt));
    return hashData;
};
exports.genrateHash = genrateHash;
const genrateCompare = async ({ plainText, hashedText }) => {
    return await bcrypt_1.default.compare(plainText, hashedText);
};
exports.genrateCompare = genrateCompare;
