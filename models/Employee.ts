import { model, models, Schema, type InferSchemaType } from "mongoose";

const employeeSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: "Salon", required: true, index: true },
    name: { type: String, required: true, trim: true },
    pin: { type: String, required: true },
    commissionRate: { type: Number, required: true, min: 0, max: 100, default: 0 },
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

employeeSchema.index({ salonId: 1, name: 1 });

export type EmployeeDocument = InferSchemaType<typeof employeeSchema>;

export const Employee = models.Employee || model("Employee", employeeSchema);
