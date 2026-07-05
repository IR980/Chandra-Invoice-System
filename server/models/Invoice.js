import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    srNo: {
      type: Number,
      required: true,
    },

    productType: {
      type: String,
      required: true,
      trim: true,
    },

    caret: {
      type: Number,
      default: 0,
    },

    weight: {
      type: Number,
      required: true,
      default: 0,
    },

    ratePerKg: {
      type: Number,
      required: true,
      default: 0,
    },

    amount: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { _id: false },
);

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    invoiceDate: {
      type: Date,
      default: Date.now,
    },

    dueDate: {
      type: Date,
      default: null,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    driverName: String,
    driverMobile: String,
    vehicleNumber: String,
    transportName: String,

    fromAddress: String,
    toAddress: String,

    dispatchDate: Date,
    deliveryDate: Date,

    ewayBillNo: String,
    lrNumber: String,

    remarks: String,

    products: [productSchema],

    subtotal: {
      type: Number,
      default: 0,
    },

    cgstRate: {
      type: Number,
      default: 0,
    },

    sgstRate: {
      type: Number,
      default: 0,
    },

    igstRate: {
      type: Number,
      default: 0,
    },

    cgstAmount: {
      type: Number,
      default: 0,
    },

    sgstAmount: {
      type: Number,
      default: 0,
    },

    igstAmount: {
      type: Number,
      default: 0,
    },

    gstAmount: {
      type: Number,
      default: 0,
    },

    discount: {
      type: Number,
      default: 0,
    },

    transportCharges: {
      type: Number,
      default: 0,
    },

    loadingCharges: {
      type: Number,
      default: 0,
    },

    otherCharges: {
      type: Number,
      default: 0,
    },

    grandTotal: {
      type: Number,
      required: true,
      default: 0,
    },

    amountPaid: {
      type: Number,
      default: 0,
    },

    balanceAmount: {
      type: Number,
      default: 0,
    },

    paymentDate: {
      type: Date,
      default: null,
    },
    paymentMode: {
      type: String,
      enum: ["Cash", "UPI", "Bank Transfer", "Check"],
      default: "UPI",
    },

    paymentStatus: {
      type: String,
      enum: ["Paid", "Unpaid", "Partial"],
      default: "Unpaid",
    },

    notes: {
      type: String,
      default: "",
    },

    termsAndConditions: {
      type: [String],
      default: [
        "Goods once sold will not be taken back.",
        "Payment due within 7 days.",
        "Subject to local jurisdiction.",
      ],
    },
  },
  {
    timestamps: true,
  },
);

const Invoice = mongoose.model("Invoice", invoiceSchema);

export default Invoice;
