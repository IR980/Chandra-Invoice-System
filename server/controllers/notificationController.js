import Notification from "../models/Notification.js";

export const getNotifications = async(req,res) => {
    try{
        const notifications = await Notification.find().sort({createAt: -1}).limit(15);

        const unreadCount = await Notification.countDocuments({isRead: false});

        res.json({
            success: true,
            notifications,
            unreadCount,
        });
    } catch (error){
        res.status(500).json({
            success: false,
            message : error.message,
        });
    }
};

// Notification Read

export const markAsRead = async(req,res) => {
    try{
        const notification = await Notification.findByIdAndUpdate(req.params.id, {isRead:true},{new: true});
        if(!notification){
            return res.status(400).json({
                success: false,
                message: "Notification not found",
            });
        }
        res.json({success: true, notification});
    }catch(error){
        console.error(error)
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// mark as all read
export const markAllAsRead = async(req, res) => {
    try {
        await Notification.updateMany({isRead: false}, {$set:{isRead: true}});
        res.status(200).json({
            success: true,
            message: "All Notification mark as read",
        });
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};