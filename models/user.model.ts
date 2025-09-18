import mongoose, {Schema, Document} from "mongoose";

export interface User extends Document {
    name: string;
    email: string;
    password: string;
    image: string;
    favorites: number[];
}

const userSchema: Schema<User> = new Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/^[\w\.-]+@[\w\.-]+\.\w{2,}$/, 'please use a valid email address'],
    },
    password: {
        type: String,
    },
    image: {
        type: String,
    }
})

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", userSchema);
export default UserModel;