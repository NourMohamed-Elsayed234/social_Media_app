"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = exports.CommentSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const mongoose_2 = require("mongoose");
exports.CommentSchema = new mongoose_1.default.Schema({
    content: {
        type: String,
        required: true,
    },
    userId: {
        type: mongoose_2.Types.ObjectId,
        ref: "user",
        required: true
    },
    postId: {
        type: mongoose_2.Types.ObjectId,
        ref: "post",
        required: true
    }
}, {
    timestamps: true
});
exports.CommentModel = mongoose_1.default.model("comment", exports.CommentSchema);
