import listings from "../fakeData/listings";

export async function AllListingsLoader({ request }) {
    const apiUrl = import.meta.env.VITE_API_URL;

    
    const response= await fetch(`${apiUrl}/listings`, {
    method: "GET",
    headers: {
        "Content-Type": "application/json",
    }
    });
    if (!response.ok) {
        throw new Error("Failed to fetch listings");
    }
    const result = await response.json();
    const listings = result.listings;
   
    const url = new URL(request.url);

    const params = {
        search: url.searchParams.get("search") || "",
        location: url.searchParams.get("location") || "",
        category: url.searchParams.get("category") || "",
        country: url.searchParams.get("country") || "",
        guests: Number(url.searchParams.get("guests")) || 0,
        price: Number(url.searchParams.get("price")) || 0,
        sort: url.searchParams.get("sort") || ""
    };

    let filteredListings = [...listings];

    /* ---------------- Search ---------------- */

    if (params.search) {

        filteredListings = filteredListings.filter((listing) => {

            const value = params.search.toLowerCase();

            return (
                listing.title.toLowerCase().includes(value) ||
                listing.location.toLowerCase().includes(value) ||
                listing.country.toLowerCase().includes(value)
            );

        });

    }

    /* ---------------- Landing Location ---------------- */

    if (params.location) {

        filteredListings = filteredListings.filter((listing) =>
            listing.location
                .toLowerCase()
                .includes(params.location.toLowerCase())
        );

    }

    /* ---------------- Category ---------------- */

    if (params.category) {

        filteredListings = filteredListings.filter(
            (listing) => listing.category === params.category
        );

    }

    /* ---------------- Country ---------------- */

    if (params.country) {

        filteredListings = filteredListings.filter(
            (listing) => listing.country === params.country
        );

    }

    /* ---------------- Guests ---------------- */

    if (params.guests > 0) {

        filteredListings = filteredListings.filter(
            (listing) => listing.maxGuests >= params.guests
        );

    }

    /* ---------------- Price ---------------- */

    if (params.price > 0) {

        filteredListings = filteredListings.filter(
            (listing) => listing.price >= params.price
        );

    }

    /* ---------------- Sorting ---------------- */

    switch (params.sort) {

        case "priceLow":

            filteredListings.sort((a, b) => a.price - b.price);
            break;

        case "priceHigh":

            filteredListings.sort((a, b) => b.price - a.price);
            break;

        case "rating":

            filteredListings.sort((a, b) => b.rating - a.rating);
            break;

        default:
            break;
    }

    return {
        listings: filteredListings,
        filters: params
    };
}