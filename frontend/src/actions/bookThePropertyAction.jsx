const API_URL=import.meta.env.VITE_API_URL;
import { redirect,useFormAction } from "react-router-dom";
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
export  function bookThePropertyAction({request,params}){
    
    
    console.log("request",request);
    const formData = new FormData(request);
    const listingId = params.id;
    const user = localStorage.getItem("user");
    const accessToken = localStorage.getItem("accessToken");
    const booking = {
        startDate: formData.get("startDate"),
        endDate: formData.get("endDate"),
        listing: listingId,
    }
    console.log("formAction",formAction);
    return redirect("/listings/"+listingId);

}