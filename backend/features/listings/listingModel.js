import mongoose from "mongoose";
const schema=mongoose.Schema;
import Review from "../reviews/reviewModel.js";// import review model as needed in middleware findOneAndDelete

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
        location: String,

        geometry: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number],
                required: true,
            },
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

        features: [
            {
                type: String,
            },
        ],
        // reviews is an array of review ids
        reviews: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
        },
        ],
        // owner is a user id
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
// delete reviews and bookings when listing is deleted when mongoose calls middleware findOneAndDelete
listingSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        await Review.deleteMany({_id:{$in:doc.reviews}});
        if (mongoose.models.Booking) {
            await mongoose.models.Booking.deleteMany({ listing: doc._id });
        }
    }
});

let Listing= mongoose.model("Listing", listingSchema);
export default Listing;