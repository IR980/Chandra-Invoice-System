import mongoose from "mongoose";

const notificationScheme = new mongoose.Schema(
    {
        title: {
            type: String,
            require: true
        },
        
        message:{
            type: String,
            require: true,
        },

        type: {
            type: String,
            enum: ["invoice", "payment", "customer", "email", "system"],
            default: "system",
        },

        isRead: {
            type: Boolean,
            default : false,
        },
    },

    {
        timestamps: true,
    }
    
);

export default mongoose.model("Notification", notificationScheme);


