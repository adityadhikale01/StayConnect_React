import  listings  from "../fakeData/listings";

export  async function AllListingsLoader() {
   // const response = await fetch("http://localhost:3000/listings");
    //const data = await response.json();
    const data = listings;
    console.log(data);
    return data;
}