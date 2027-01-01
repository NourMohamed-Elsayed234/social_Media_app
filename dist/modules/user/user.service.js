"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserApllication = void 0;
const error_exeption_1 = require("../../common/exeptions/error.exeption");
const user_model_1 = require("../../database/model/user.model");
const dataBaseRepository_1 = require("../../database/Repository/dataBaseRepository");
class UserApllication {
    userReposatory;
    constructor() {
        this.userReposatory = new dataBaseRepository_1.dataBaseRepository(user_model_1.UserModel);
    }
    async getProfile(userId) {
        const user = await this.userReposatory.findOne({
            filter: { _id: userId },
        });
        if (!user) {
            throw new error_exeption_1.BadRequestException("user not found");
        }
        return user;
    }
    async updateProfile(userId, payload) {
        const existUser = await this.userReposatory.findOne({ filter: { _id: userId } });
        if (!existUser) {
            throw new error_exeption_1.BadRequestException("user not found");
        }
        const updatedDate = {};
        if (payload.name !== undefined)
            updatedDate.name = payload.name;
        if (payload.bio !== undefined)
            updatedDate.bio = payload.bio;
        if (payload.avatar !== undefined)
            updatedDate.avatar = payload.avatar;
        const updataUser = await this.userReposatory.update({
            filter: { _id: userId },
            update: updatedDate,
            options: { new: true }
        });
        if (!updataUser) {
            throw new error_exeption_1.BadRequestException("failed to update profile");
        }
        return updataUser;
    }
    async toggleFollow(currentUserId, targetUserId) {
        if (!targetUserId) {
            throw new error_exeption_1.BadRequestException("targetId is required");
        }
        if (currentUserId === targetUserId) {
            throw new error_exeption_1.BadRequestException("you cannot follow yourself");
        }
        const targetUser = await this.userReposatory.findOne({
            filter: { _id: targetUserId },
        });
        if (!targetUser) {
            throw new error_exeption_1.BadRequestException("target user not found");
        }
        const currentUser = await this.userReposatory.findOne({
            filter: { _id: currentUserId },
        });
        if (!currentUser) {
            throw new error_exeption_1.BadRequestException("current user not found");
        }
        const isAlreadyFollowing = (targetUser.followers || []).some((id) => id.toString() === currentUserId.toString());
        //unfollow
        if (isAlreadyFollowing) {
            await this.userReposatory.update({
                filter: { _id: currentUserId },
                update: { $pull: { following: targetUserId } },
            });
            await this.userReposatory.update({
                filter: { _id: targetUserId },
                update: { $pull: { followers: currentUserId } },
            });
            return { isFollowing: false, message: "unfollowed successfully" };
            //follow
        }
        else {
            await this.userReposatory.update({
                filter: { _id: currentUserId },
                update: { $addToSet: { following: targetUserId } },
            });
            await this.userReposatory.update({
                filter: { _id: targetUserId },
                update: { $addToSet: { followers: currentUserId } },
            });
            return { isFollowing: true, message: "followed successfully" };
        }
    }
    async sarchUsers(currentUserId, rowQuery) {
        const query = typeof rowQuery === "string" ? rowQuery.trim() : "";
        if (!query) {
            throw new error_exeption_1.BadRequestException("query is required");
        }
        const regex = new RegExp(query, "i");
        const users = await this.userReposatory.findAll({
            filter: {
                _id: { $ne: currentUserId },
                $or: [{ name: regex }, { email: regex }]
            },
            select: "name bio avatar followers following isPrivate"
        });
        return users;
    }
    async getSuggestions(currentUserId) {
        const currentUser = await this.userReposatory.findOne({
            filter: { _id: currentUserId },
        });
        if (!currentUser) {
            throw new error_exeption_1.BadRequestException("current user not found");
        }
        const followingIds = (currentUser.following || []).map((id) => id.toString());
        const excludedIds = [currentUserId.toString(), ...followingIds];
        const suggestions = await this.userReposatory.findAll({
            filter: {
                _id: { $nin: excludedIds },
            },
            select: "name bio avatar followers following isPrivate",
            options: { limit: 10 }
        });
        return suggestions;
    }
    async togglePrivacy(userId) {
        const user = await this.userReposatory.findOne({
            filter: { _id: userId },
        });
        if (!user) {
            throw new error_exeption_1.BadRequestException("user not found");
        }
        const updatedState = !user.isPrivate;
        const updatedUser = await this.userReposatory.update({
            filter: { _id: userId },
            update: { isPrivate: updatedState },
            options: { new: true },
        });
        return {
            isPrivate: updatedUser?.isPrivate ?? updatedState,
            message: updatedState
                ? "account set to private successfully"
                : "account set to public successfully",
        };
    }
    async deleteAccount(userId) {
        const user = await this.userReposatory.findOne({ filter: { _id: userId, isDeleted: { $ne: true } } });
        if (!user) {
            throw new error_exeption_1.NotFoundException("user not found");
        }
        const deletedUser = await this.userReposatory.update({ filter: { _id: userId }, update: { isDeleted: true, deletedAt: new Date() } });
        if (!deletedUser) {
            throw new error_exeption_1.NotFoundException("somthing went wrong");
        }
        return deletedUser;
    }
}
exports.UserApllication = UserApllication;
let userService = new UserApllication();
exports.default = userService;
