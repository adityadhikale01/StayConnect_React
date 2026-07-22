import mongoose from "mongoose";
const schema=mongoose.Schema;
import Review from "../reviews/reviewModel.js";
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

        image:[ {
            url:{
            type: String,
            required: true,
        },
        filename:{
            type: String,
            required: true,
        }
        }
        ],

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

        // rating: {
        //     type: Number,
        //     default: 0,
        // },

        // reviewCount: {
        //     type: Number,
        //     default: 0,
        // },

        features: [
            {
                type: String,
            },
        ],
        reviews: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
        },
        ],
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

listingSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        await Review.deleteMany({_id:{$in:doc.reviews}});
    }
});

let Listing= mongoose.model("Listing", listingSchema);
export default Listing;