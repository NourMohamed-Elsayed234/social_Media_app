"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttachmentTypeEnum = exports.ReactionEnum = exports.PostStatusEnum = exports.PostprivacyEnum = void 0;
var PostprivacyEnum;
(function (PostprivacyEnum) {
    PostprivacyEnum["public"] = "public";
    PostprivacyEnum["friends"] = "friends";
    PostprivacyEnum["private"] = "private";
})(PostprivacyEnum || (exports.PostprivacyEnum = PostprivacyEnum = {}));
var PostStatusEnum;
(function (PostStatusEnum) {
    PostStatusEnum["draft"] = "draft";
    PostStatusEnum["published"] = "published";
    PostStatusEnum["archived"] = "archived";
})(PostStatusEnum || (exports.PostStatusEnum = PostStatusEnum = {}));
var ReactionEnum;
(function (ReactionEnum) {
    ReactionEnum["like"] = "like";
    ReactionEnum["love"] = "love";
    ReactionEnum["haha"] = "haha";
    ReactionEnum["wow"] = "wow";
    ReactionEnum["sad"] = "sad";
    ReactionEnum["care"] = "care";
    ReactionEnum["angry"] = "angry";
})(ReactionEnum || (exports.ReactionEnum = ReactionEnum = {}));
var AttachmentTypeEnum;
(function (AttachmentTypeEnum) {
    AttachmentTypeEnum["image"] = "image";
    AttachmentTypeEnum["video"] = "video";
    AttachmentTypeEnum["file"] = "file";
})(AttachmentTypeEnum || (exports.AttachmentTypeEnum = AttachmentTypeEnum = {}));
