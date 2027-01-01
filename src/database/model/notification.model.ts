import mongoose, { Schema } from "mongoose";
import { INotification } from "../../common/interFace/notification.interface";
import { NotificationType } from "../../common/enums/notification.enum";





const NotificationSchema = new Schema<INotification>({
    userId:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:"user"
    },
    senderId:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:"user"
    },
    type:{
        type:String,
        enum:Object.values(NotificationType),
        required:true
    },
    title:{
        type:String
    },
    body:{
        type:String
    },
    entityId:{
        type:Schema.Types.ObjectId,
        default:null
    },
    isSeen:{
        type:Boolean,
        default:false
    },
    seenAt:{
        type:Date,
        default:null
    },
    isDeleted:{
        type:Boolean,
        default:false 
    },
    deletedAt:{
        type:Date,
        default:null
    }

},
{
timestamps:true
})

NotificationSchema.index({userId:1,isSeen:1,createdAt:-1})
NotificationSchema.pre(/^find/, function () {
  const query = this as mongoose.Query<unknown, unknown>;
  const filter = query.getFilter() as Record<string, unknown>;

  if (filter.includeDeleted === true) {
    delete filter.includeDeleted;
    return;
  }

  query.where({ isDeleted: { $ne: true } });
})
export const NotificationModel = mongoose.model<INotification>("Notification",NotificationSchema)
