import Notification from "../models/Notification.js";

const createNotification = async (title,message,type="system") => {
    try{
        await Notification.create({title,message,type});

    } catch(error){
        console.log(error);
    }
};

export default createNotification;
