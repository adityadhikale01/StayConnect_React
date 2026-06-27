import  listings  from "../fakeData/listings";

export  async function AllListingsLoader({request}) {
   // const response = await fetch("http://localhost:3000/listings");

    const url = new URL(request.url);

    const location = url.searchParams.get("location");
    const checkIn = url.searchParams.get("checkIn");
    const checkOut = url.searchParams.get("checkOut");
    const guests = url.searchParams.get("guests");

    console.log({
        location,
        checkIn,
        checkOut,
        guests
    });
    //const data = await response.json();
    const data = listings;
    console.log(data);
    return data;
}