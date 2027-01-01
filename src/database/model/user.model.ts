import mongoose, { Schema ,Types} from "mongoose";
import { Iuser } from "../../common/interFace/user.interface";
import { userEnum } from "../../common/enums/user.enum";
import { providerEnum } from "../../common/enums/user.enum";

export const UserSchema = new Schema<Iuser>({
    name:{
        type:String,
      required:true
    },
    email:{
      type:String,
      required:true,
      unique:true
    
    },
    password:{
      type:String,
      require: function() {
            return this.provider === providerEnum.System
        }
    },
    isVarified:{
        type:Boolean,
        default:false
    },
    phone:{
       type:Number 
    },
    age:{
       type:Number  
    },
    role:{
      type:Number,
      enum:userEnum,
      default:userEnum.User
    },
    bio: {
    type: String,
     default: "",
},
   avatar: {
   type: String,
  required: false,
},
followers: [
  {
    type: Schema.Types.ObjectId,
    ref: "user",
    default: [],
  },
],
following: [
  {
    type: Schema.Types.ObjectId,
    ref: "user",
    default: [],
  },
],
isPrivate:{
  type:Boolean,
  default:false
},
provider:{
  type:String,
  enum:providerEnum,
  default:providerEnum.System
},
isDeleted: {
   type: Boolean,
    default: false
   },
deletedAt: {
   type: Date,
    default: null
 }

})
UserSchema.pre(/^find/, function () {
  const query = this as mongoose.Query<unknown, unknown>;
  const filter = query.getFilter() as Record<string, unknown>;

  if (filter.includeDeleted === true) {
    delete filter.includeDeleted;
    return;
  }

  query.where({ isDeleted: { $ne: true } });
})
export const UserModel = mongoose.model<Iuser>("user",UserSchema)
