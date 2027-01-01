import { NextFunction, Router } from "express";
import { Request, Response } from "express";
import { successResponse } from "../../common/exeptions/success.exeption";
import { notificationService } from "./notification.service";
import { auth } from "../../common/middleware/middleware.auth";
import { IReqest } from "../../common/interFace/request.interface";
import { NotificationType } from "../../common/enums/notification.enum";

const router = Router();

//for testing

router.post("/send", async (req: Request, res: Response) => {
  const { token } = req.body;
  await notificationService.sendNotfication({
    token,
    notification: { title: "test", body: "test" },
  });
  return successResponse({ res, data: "notification sent" });
});
//for testing
router.post( "/create-notification",auth,async (req: IReqest, res: Response, next: NextFunction) => {
    try {
      const { userId, type, title, body, entityId } = req.body;

      const notification = await notificationService.createNotification({
        userId: userId || (req.userId as string),  
        senderId: req.userId as string,
        type: type || NotificationType.login,
        title,
        body,
        entityId: entityId ?? null,
      });

      return successResponse({
        res,
        message: "notification created and sent successfully",
        data: notification,
      });
    } catch (error) {
      next(error);
    }
  },
)
router.get("/get-notifications", auth, async (req: IReqest, res: Response, next: NextFunction)=>{
let data  = await notificationService.getmyNotifications(req.userId as string)
successResponse({res,message:"notifications fetched successfully",data})
})
router.patch("/mark-as-seen/:id/seen", auth, async (req: IReqest, res: Response, next: NextFunction)=>{
  let data = await notificationService.MarkAsSeen(req.userId as string,req.params.id as string)
  successResponse({res,message:"notification marked as seen successfully",data})
})
router.patch("/mark-All-seen", auth, async (req: IReqest, res: Response, next: NextFunction)=>{
  let data = await notificationService.MarkAllSeen(req.userId as string)
  successResponse({res,message:"All notifications marked as seen successfully",data})
})

router.delete("/delete-notification/:id", auth, async (req: IReqest, res: Response, next: NextFunction)=>{
  let data = await notificationService.deleteNotification(req.userId as string,req.params.id as string)
  successResponse({res,message:"notification deleted successfully",data})
})
export default router;
