import { model, models, Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    salonId: { type: Schema.Types.ObjectId, ref: "Salon", required: true, index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["owner"], default: "owner" },
  },
  {
    timestamps: true,
  },
);

export type UserDocument = InferSchemaType<typeof userSchema>;

export const User = models.User || model("User", userSchema);
