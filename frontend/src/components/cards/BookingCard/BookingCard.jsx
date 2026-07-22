import "./BookingCard.css";
import {Form} from "react-router-dom";
export default function BookingCard({ price, listingId }) {
  
  return (
    <aside className="booking-card">
     
      <div className="booking-price">
        <h2>₹{price}</h2>
        <span>/ night</span>
      </div>
 <Form method="post" action="booking">
      <div className="booking-form">

        <div className="BookingCard-form-group">
          <label>Check In</label>
          <input type="date" />
        </div>

        <div className="BookingCard-form-group">
          <label>Check Out</label>
          <input type="date" />
        </div>

        <div className="BookingCard-form-group">
          <label>Rooms</label>
          <input
            type="number"
            min="1"
            defaultValue="1"
          />
        </div>

        <div className="BookingCard-form-group">
          <label>Guests</label>
          <input
            type="number"
            min="1"
            defaultValue="2"
          />
        </div>

        <div className="BookingCard-form-group">
          <label>Special Requests</label>

          <textarea
            rows="4"
            placeholder="Extra bed, airport pickup..."
          />
        </div>

        <button className="reserve-btn">
          Reserve Now
        </button>

        </div>
      </Form>
    </aside>
  );
}