"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = exports.CommentSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const mongoose_2 = require("mongoose");
const post_enum_1 = require("../../common/enums/post.enum");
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
    },
    parentCommentId: {
        type: mongoose_2.Types.ObjectId,
        ref: "comment",
        required: false
    },
    reactions: [{
            userId: {
                type: mongoose_2.Types.ObjectId,
                ref: "user",
                required: true
            },
            type: {
                type: String,
                enum: Object.values(post_enum_1.ReactionEnum),
                required: true
            }
        }],
    repliesCount: {
        type: Number,
        default: 0
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});
exports.CommentSchema.index({ postId: 1, parentCommentId: 1, createdAt: -1 });
exports.CommentSchema.pre(/^find/, function () {
    const query = this;
    const filter = query.getFilter();
    if (filter.includeDeleted === true) {
        delete filter.includeDeleted;
        return;
    }
    query.where({ isDeleted: { $ne: true } });
});
exports.CommentModel = mongoose_1.default.model("comment", exports.CommentSchema);
