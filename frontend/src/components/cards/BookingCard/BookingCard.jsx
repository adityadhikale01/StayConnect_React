import { useState } from "react";
import { Link, useFetcher } from "react-router-dom";
import { CalendarCheck2, CheckCircle2, Users, BedDouble, Sparkles } from "lucide-react";
import ErrorBlock from "../../errorBlock/ErrorBlock.jsx";
import "./BookingCard.css";

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatShortDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function datesOverlap(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}

export default function BookingCard({
  price = 0,
  listingId,
  maxGuests = 2,
  bookedDates = [],
}) {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state === "submitting";
  const todayStr = getTodayDateString();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(Math.min(2, maxGuests));
  const [specialRequests, setSpecialRequests] = useState("");
  const [clientError, setClientError] = useState("");
  const [dismissedReceipt, setDismissedReceipt] = useState(false);

  const [prevFetcherState, setPrevFetcherState] = useState(fetcher.state);
  if (fetcher.state !== prevFetcherState) {
    setPrevFetcherState(fetcher.state);
    if (fetcher.state === "submitting") {
      setDismissedReceipt(false);
    }
  }

  const maxAllowedGuests = (maxGuests || 2) * (Number(rooms) || 1);

  let nights = 0;
  if (checkIn && checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    if (diff > 0) nights = diff;
  }

  const hasConflict =
    checkIn &&
    checkOut &&
    nights > 0 &&
    bookedDates.some((b) =>
      datesOverlap(
        new Date(checkIn),
        new Date(checkOut),
        new Date(b.checkIn),
        new Date(b.checkOut)
      )
    );

  const totalPrice = nights > 0 ? price * nights * (Number(rooms) || 1) : 0;
  const confirmedBooking =
    !dismissedReceipt && fetcher.data?.success ? fetcher.data.booking : null;

  function handleSubmit(e) {
    setClientError("");

    if (!checkIn || !checkOut) {
      e.preventDefault();
      setClientError("Please select both check-in and check-out dates.");
      return;
    }

    if (nights < 1) {
      e.preventDefault();
      setClientError("Check-out date must be after check-in date.");
      return;
    }

    if (hasConflict) {
      e.preventDefault();
      setClientError(
        "Those dates overlap with an existing booking. Please pick available dates."
      );
      return;
    }

    if (guests > maxAllowedGuests) {
      e.preventDefault();
      setClientError(
        `Maximum ${maxAllowedGuests} guest(s) allowed for ${rooms} room(s).`
      );
    }
  }

  if (confirmedBooking) {
    return (
      <aside className="booking-card booking-card--confirmed">
        <div className="booking-success-badge">
          <CheckCircle2 size={28} />
          <div>
            <h3>Booking Confirmed!</h3>
            <p>Ref #{confirmedBooking._id?.slice(-6).toUpperCase()}</p>
          </div>
        </div>

        <div className="booking-receipt-rows">
          <div>
            <span>Check-in</span>
            <strong>{formatShortDate(confirmedBooking.checkIn)}</strong>
          </div>
          <div>
            <span>Check-out</span>
            <strong>{formatShortDate(confirmedBooking.checkOut)}</strong>
          </div>
          <div>
            <span>Stay</span>
            <strong>
              {confirmedBooking.nights} night(s) · {confirmedBooking.rooms} room(s)
            </strong>
          </div>
          <div>
            <span>Guests</span>
            <strong>{confirmedBooking.guests}</strong>
          </div>
          <div className="receipt-total">
            <span>Total</span>
            <strong>
              ₹{Number(confirmedBooking.totalPrice).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <div className="booking-confirmed-actions">
          <Link to="/profile" className="reserve-btn booking-profile-link">
            View My Trips
          </Link>
          <button
            type="button"
            className="book-another-btn"
            onClick={() => {
              setDismissedReceipt(true);
              setCheckIn("");
              setCheckOut("");
              setSpecialRequests("");
            }}
          >
            Book Different Dates
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside className="booking-card">
      <div className="booking-price">
        <h2>₹{Number(price).toLocaleString("en-IN")}</h2>
        <span>/ night</span>
        <span className="booking-guest-cap">
          <Users size={14} /> Up to {maxGuests} guests/room
        </span>
      </div>

      {clientError && <ErrorBlock messageToShow={clientError} />}
      {!fetcher.data?.success && (
        <ErrorBlock
          errors={fetcher.data?.errors}
          messageToShow={fetcher.data?.message}
        />
      )}

      {hasConflict && !clientError && (
        <div className="booking-conflict-alert">
          These dates overlap with an existing reservation.
        </div>
      )}

      <fetcher.Form
        method="post"
        action={`/listings/${listingId}/booking`}
        onSubmit={handleSubmit}
      >
        <div className="booking-form">
          <div className="booking-dates-row">
            <div className="BookingCard-form-group">
              <label htmlFor="booking-checkIn">Check In</label>
              <input
                id="booking-checkIn"
                type="date"
                name="checkIn"
                min={todayStr}
                value={checkIn}
                onChange={(e) => {
                  const val = e.target.value;
                  setCheckIn(val);
                  setClientError("");
                  if (checkOut && val >= checkOut) {
                    setCheckOut("");
                  }
                }}
                required
              />
            </div>

            <div className="BookingCard-form-group">
              <label htmlFor="booking-checkOut">Check Out</label>
              <input
                id="booking-checkOut"
                type="date"
                name="checkOut"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setClientError("");
                }}
                required
              />
            </div>
          </div>

          <div className="booking-dates-row">
            <div className="BookingCard-form-group">
              <label htmlFor="booking-rooms">
                <BedDouble size={14} /> Rooms
              </label>
              <input
                id="booking-rooms"
                type="number"
                name="rooms"
                min="1"
                max="20"
                value={rooms}
                onChange={(e) => {
                  setRooms(Math.max(1, Number(e.target.value) || 1));
                  setClientError("");
                }}
                required
              />
            </div>

            <div className="BookingCard-form-group">
              <label htmlFor="booking-guests">
                <Users size={14} /> Guests
              </label>
              <input
                id="booking-guests"
                type="number"
                name="guests"
                min="1"
                max={maxAllowedGuests}
                value={guests}
                onChange={(e) => {
                  setGuests(Math.max(1, Number(e.target.value) || 1));
                  setClientError("");
                }}
                required
              />
            </div>
          </div>

          <div className="BookingCard-form-group">
            <label htmlFor="booking-requests">Special Requests</label>
            <textarea
              id="booking-requests"
              name="specialRequests"
              rows="3"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Extra bed, early check-in, airport pickup..."
            />
          </div>

          {nights > 0 && (
            <div className="booking-price-summary">
              <div className="summary-row">
                <span>
                  ₹{Number(price).toLocaleString("en-IN")} × {nights} night(s) ×{" "}
                  {rooms} room(s)
                </span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="reserve-btn"
            disabled={isSubmitting || hasConflict}
          >
            <Sparkles size={17} />
            {isSubmitting ? "Confirming..." : "Reserve Now"}
          </button>
        </div>
      </fetcher.Form>

      {bookedDates.length > 0 && (
        <div className="booked-dates-box">
          <div className="booked-dates-title">
            <CalendarCheck2 size={15} />
            <span>Already Reserved Dates</span>
          </div>
          <ul>
            {bookedDates.slice(0, 4).map((b, idx) => (
              <li key={b._id || idx}>
                {formatShortDate(b.checkIn)} – {formatShortDate(b.checkOut)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
