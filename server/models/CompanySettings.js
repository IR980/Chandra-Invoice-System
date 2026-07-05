import mongoose from "mongoose";

const companySettingsSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
    },

    logo: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    gstNumber: {
      type: String,
      required: true,
    },

    panNumber: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    website: {
      type: String,
      default: "",
    },

    bankName: {
      type: String,
      required: true,
    },

    accountHolder: {
      type: String,
      required: true,
    },

    accountNumber: {
      type: String,
      required: true,
    },

    ifscCode: {
      type: String,
      required: true,
    },

    upiId: {
      type: String,
      default: "",
    },

    qrCode: {
      type: String,
      default: "",
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("CompanySettings",companySettingsSchema);