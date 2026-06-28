import mongoose from "mongoose";
const schema=mongoose.Schema;

const listingSchema = new schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        image: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            required: true,
        },

        location: {
            type: String,
            required: true,
        },

        country: {
            type: String,
            required: true,
        },

        category: {
            type: String,
            required: true,
        },

        maxGuests: {
            type: Number,
            default: 2,
        },

        rating: {
            type: Number,
            default: 0,
        },

        reviewCount: {
            type: Number,
            default: 0,
        },

        features: [
            {
                type: String,
            },
        ],

        host: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    }
);
let Listing= mongoose.model("Listing", listingSchema);
export default Listing;