import { BadRequestException, NotFoundException } from "../../common/exeptions/error.exeption";
import { Iuser } from "../../common/interFace/user.interface";
import { UserModel } from "../../database/model/user.model";
import { dataBaseRepository } from "../../database/Repository/dataBaseRepository";


export class UserApllication{
    private userReposatory :dataBaseRepository<Iuser>
 
    constructor(){
    this.userReposatory = new dataBaseRepository<Iuser>(UserModel)
    }

async getProfile(userId:string){
    const user = await this.userReposatory.findOne({
    filter: { _id: userId },
  })
  if (!user) {
    throw new BadRequestException("user not found");
  }
  return user
}
async updateProfile(userId:string,payload:{ name?: string; bio?: string; avatar?: string }){
    const existUser = await this.userReposatory.findOne({filter:{_id:userId}})
    if (!existUser) {
    throw new BadRequestException("user not found");
  }
  const updatedDate:Partial<Iuser> = {}
  if (payload.name !== undefined) updatedDate.name = payload.name;
  if (payload.bio !== undefined) updatedDate.bio = payload.bio;
  if (payload.avatar !== undefined) updatedDate.avatar = payload.avatar;

  const updataUser = await this.userReposatory.update({
    filter: { _id: userId },
    update: updatedDate,
    options: { new: true }
  })
  if (!updataUser) {
    throw new BadRequestException("failed to update profile");
  }
  return updataUser

}
async toggleFollow(currentUserId: string, targetUserId: string | string[] | undefined){
  if (!targetUserId) {
    throw new BadRequestException("targetId is required");
  }
    if(currentUserId === targetUserId){
    throw new BadRequestException("you cannot follow yourself");
  }
   const targetUser = await this.userReposatory.findOne({
    filter: { _id: targetUserId },
  })
   if (!targetUser) {
    throw new BadRequestException("target user not found");
  }
  const currentUser = await this.userReposatory.findOne({
    filter: { _id: currentUserId },
  })
  if (!currentUser) {
    throw new BadRequestException("current user not found");
  }
  const isAlreadyFollowing = (targetUser.followers || []).some(
    (id) => id.toString() === currentUserId.toString()
  )
  //unfollow
  if (isAlreadyFollowing) {
    await this.userReposatory.update({
      filter: { _id: currentUserId },
      update: { $pull: { following: targetUserId } },
    })
    await this.userReposatory.update({
  filter: { _id: targetUserId },
  update: { $pull: { followers: currentUserId } },
})
 return { isFollowing: false, message: "unfollowed successfully" }
//follow
}else{
 await this.userReposatory.update({
  filter: { _id: currentUserId },
  update: { $addToSet: { following: targetUserId } },
}) 
await this.userReposatory.update({
  filter: { _id: targetUserId },
  update: { $addToSet: { followers: currentUserId } },
})
return { isFollowing: true, message: "followed successfully" }  
}
}
async sarchUsers(currentUserId:string,rowQuery:unknown){
  const query = typeof rowQuery === "string" ? rowQuery.trim() : ""
  if(!query){
    throw new BadRequestException("query is required")
  }
  const regex = new RegExp(query,"i")
  const users = await this.userReposatory.findAll({

    filter:{
      _id:{$ne:currentUserId},
      $or: [{ name: regex }, { email: regex }]
    },
    select:"name bio avatar followers following isPrivate"
  })
  return users
}
async getSuggestions(currentUserId: string) {
  const currentUser = await this.userReposatory.findOne({
    filter: { _id: currentUserId },
  })
  if (!currentUser) {
    throw new BadRequestException("current user not found");
  }
  const followingIds = (currentUser.following || []).map((id) =>
    id.toString()
  )
  const excludedIds = [currentUserId.toString(), ...followingIds]
  const suggestions = await this.userReposatory.findAll({
    filter: {
      _id: { $nin: excludedIds },
    },
    select: "name bio avatar followers following isPrivate",
    options: { limit: 10 }
  })

  return suggestions
}
 async togglePrivacy(userId: string) {
  const user = await this.userReposatory.findOne({
    filter: { _id: userId },
  });
  if (!user) {
    throw new BadRequestException("user not found");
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
  }
}
async deleteAccount(userId:string) {
  const user = await this.userReposatory.findOne({filter:{_id:userId,isDeleted:{ $ne: true }}})
  if(!user){
  throw new NotFoundException("user not found")
}
  const deletedUser = await this.userReposatory.update({filter:{_id:userId},update:{isDeleted:true,deletedAt: new Date()}})
  if(!deletedUser){
    throw new NotFoundException("somthing went wrong")
  }
  return deletedUser
}
}


let userService = new UserApllication()
export default userService

