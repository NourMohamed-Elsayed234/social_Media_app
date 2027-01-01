import mongoose, { Types } from "mongoose";
import { IPost } from "../../common/interFace/post.interface";
import {
  AttachmentTypeEnum,
  ReactionEnum,
  PostStatusEnum,
  PostprivacyEnum,
} from "../../common/enums/post.enum";

export const PostSchema = new mongoose.Schema<IPost>(
  {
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
      type: Types.ObjectId,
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
          enum: Object.values(AttachmentTypeEnum),
          _id: false,
        },
      },
    ],
    reactions: [
      {
        userId: {
          type: Types.ObjectId,
          ref: "user",
          required: true,
        },
        type: {
          type: String,
          enum: Object.values(ReactionEnum),
          required: true,
          _id: false,
        },
      },
    ],
    mentions: [
      {
        type: Types.ObjectId,
        ref: "user",
      },
    ],
    sharedPost: {
      type: Types.ObjectId,
      ref: "post",
    },
    status: {
      type: String,
      enum: Object.values(PostStatusEnum),
      default: PostStatusEnum.published,
    },
    privacy: {
      type: String,
      enum: Object.values(PostprivacyEnum),
      default: PostprivacyEnum.public,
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
    isDeleted:{ 
        type: Boolean,
         default: false 
    },
    deletedAt: {
     type: Date,
     default: null },
  },
  {
    timestamps: true,
  },
);
PostSchema.index({ userId: 1, createdAt: -1 });
PostSchema.pre(/^find/, function () {
  const query = this as mongoose.Query<unknown, unknown>;
  const filter = query.getFilter() as Record<string, unknown>;

  if (filter.includeDeleted === true) {
    delete filter.includeDeleted;
    return;
  }

  query.where({ isDeleted: { $ne: true } });
})

export const PostModel = mongoose.model<IPost>("post", PostSchema);
