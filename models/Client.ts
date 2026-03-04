import { model, models, Schema, type InferSchemaType } from "mongoose";

const clientSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: "Salon", required: true, index: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, default: "" },
    visitCount: { type: Number, default: 0 },
    totalSpent: { type: Number, default: 0 },
    lastVisit: { type: Date, default: null },
  },
  {
    timestamps: true,
  },
);

clientSchema.index({ salonId: 1, phone: 1 });

export type ClientDocument = InferSchemaType<typeof clientSchema>;

export const Client = models.Client || model("Client", clientSchema);
