"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModel = exports.PostSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const post_enum_1 = require("../../common/enums/post.enum");
exports.PostSchema = new mongoose_1.default.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: false,
    },
    userId: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true,
    },
    attachments: [
        {
            key: {
                type: String,
                required: true,
            },
            type: {
                type: String,
                enum: Object.values(post_enum_1.AttachmentTypeEnum),
                _id: false,
            },
        },
    ],
    reactions: [
        {
            userId: {
                type: mongoose_1.Types.ObjectId,
                ref: "user",
                required: true,
            },
            type: {
                type: String,
                enum: Object.values(post_enum_1.ReactionEnum),
                required: true,
                _id: false,
            },
        },
    ],
    mentions: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "user",
        },
    ],
    sharedPost: {
        type: mongoose_1.Types.ObjectId,
        ref: "post",
    },
    status: {
        type: String,
        enum: Object.values(post_enum_1.PostStatusEnum),
        default: post_enum_1.PostStatusEnum.published,
    },
    privacy: {
        type: String,
        enum: Object.values(post_enum_1.PostprivacyEnum),
        default: post_enum_1.PostprivacyEnum.public,
    },
    blockComment: {
        type: Boolean,
        default: false,
    },
    hideReactions: {
        type: Boolean,
        default: false,
    },
    hideShare: {
        type: Boolean,
        default: false,
    },
    commentsCount: {
        type: Number,
        default: 0,
    },
    sharesCount: {
        type: Number,
        default: 0,
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    },
}, {
    timestamps: true,
});
exports.PostSchema.index({ userId: 1, createdAt: -1 });
exports.PostSchema.pre(/^find/, function () {
    const query = this;
    const filter = query.getFilter();
    if (filter.includeDeleted === true) {
        delete filter.includeDeleted;
        return;
    }
    query.where({ isDeleted: { $ne: true } });
});
exports.PostModel = mongoose_1.default.model("post", exports.PostSchema);
