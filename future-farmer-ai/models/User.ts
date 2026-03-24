import mongoose, { Schema, models, model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  image?: string;
  password?: string;
  provider?: string;
  providerId?: string;
  location?: string;
  language?: "en" | "te";
  crops?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    image: {
      type: String,
      default: "",
    },
    password: {
      type: String,
      select: false,
    },
    provider: {
      type: String,
      enum: ["google", "github", "credentials"],
      default: "credentials",
    },
    providerId: {
      type: String,
    },
    location: {
      type: String,
      default: "",
    },
    language: {
      type: String,
      enum: ["en", "te"],
      default: "en",
    },
    crops: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const User = models.User || model<IUser>("User", UserSchema);

export default User;
