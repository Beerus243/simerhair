import { model, models, Schema, type InferSchemaType } from "mongoose";

const invoiceServiceSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    commissionPercentage: { type: Number, required: true, min: 0, max: 100 },
  },
  {
    _id: false,
  },
);

const invoiceSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: "Salon", required: true, index: true },
    invoiceNumber: { type: String, required: true },
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true },
    services: { type: [invoiceServiceSchema], default: [] },
    totalAmount: { type: Number, required: true, min: 0 },
    commissionAmount: { type: Number, required: true, min: 0 },
    paidAmount: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ["cash", "mobile_money", "card", "other"],
      default: "cash",
    },
    status: {
      type: String,
      enum: ["paid", "partial", "unpaid"],
      default: "paid",
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  },
);

invoiceSchema.index({ salonId: 1, invoiceNumber: 1 }, { unique: true });
invoiceSchema.index({ salonId: 1, createdAt: -1 });

export type InvoiceDocument = InferSchemaType<typeof invoiceSchema>;

export const Invoice = models.Invoice || model("Invoice", invoiceSchema);
