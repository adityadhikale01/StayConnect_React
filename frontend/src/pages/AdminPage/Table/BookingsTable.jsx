import "./BookingsTable.css";
import UserAvatar from "../../../components/common/UserAvatar/UserAvatar.jsx";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BookingsTable({ bookings = [] }) {
  return (
    <section className="table-card">
      <div className="table-header">
        <h2>Bookings</h2>
        <span>{bookings.length} Total Reservations</span>
      </div>

      {bookings.length === 0 ? (
        <p className="table-empty">No bookings have been placed yet.</p>
      ) : (
        <div className="table-wrapper">
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Listing</th>
                <th>Dates</th>
                <th>Guests / Rooms</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => {
                const guestName = booking.user?.name || "Guest";
                return (
                  <tr key={booking._id}>
                    <td data-label="Guest">
                      <div className="user-cell">
                        <UserAvatar
                          name={guestName}
                          avatar={booking.user?.avatar}
                          size="sm"
                        />
                        <div>
                          <span className="review-name">{guestName}</span>
                          <span className="review-email">
                            {booking.user?.email || "N/A"}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td data-label="Listing">
                      <strong>{booking.listing?.title || "Listing"}</strong>
                      <div className="review-email">
                        {booking.listing?.location || ""}
                      </div>
                    </td>

                    <td data-label="Dates">
                      {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
                      <div className="review-email">{booking.nights} night(s)</div>
                    </td>

                    <td data-label="Guests / Rooms">
                      {booking.guests} guest(s) · {booking.rooms} room(s)
                    </td>

                    <td data-label="Total">
                      <strong>
                        ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
                      </strong>
                    </td>

                    <td data-label="Status">
                      <span className={`booking-status-badge ${booking.status}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
