
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        city: {
            type: String,
            required: true,
            trim: true
        },

        type: {
            type: String,
            enum: ["Appartement", "Villa", "Maison", "Terrain"],
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        rooms: {
            type: Number,
            required: true,
            min: 0
        },

        area: {
            type: Number,
            required: true,
            min: 1
        },

        image: {
            type: String,
            default: ""
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Property = mongoose.model("Property", propertySchema);

export default Property;
