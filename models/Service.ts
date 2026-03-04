import { model, models, Schema, type InferSchemaType } from "mongoose";

const serviceSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: "Salon", required: true, index: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    commissionPercentage: { type: Number, required: true, min: 0, max: 100 },
    duration: { type: Number, required: true, min: 1 },
  },
  {
    timestamps: true,
  },
);

serviceSchema.index({ salonId: 1, name: 1 }, { unique: true });

export type ServiceDocument = InferSchemaType<typeof serviceSchema>;

export const Service = models.Service || model("Service", serviceSchema);
