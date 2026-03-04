import { model, models, Schema, type InferSchemaType } from "mongoose";

const salonSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    logo: { type: String, default: "" },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    subscriptionStatus: {
      type: String,
      enum: ["trial", "active", "past_due", "cancelled"],
      default: "trial",
    },
    currency: {
      type: String,
      enum: ["USD", "CDF"],
      default: "USD",
    },
    invoicePrefix: {
      type: String,
      default: "INV",
    },
    invoiceCounter: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  },
);

export type SalonDocument = InferSchemaType<typeof salonSchema>;

export const Salon = models.Salon || model("Salon", salonSchema);
