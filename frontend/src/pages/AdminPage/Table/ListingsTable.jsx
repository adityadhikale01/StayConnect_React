import "./ListingsTable.css";
import { Link } from "react-router-dom";

function ListingsTable({ listings }) {
  return (
    <section className="table-card">
      <div className="table-header">
        <h2>Listings</h2>
        <span>{listings.length} Active Listings</span>
      </div>

      <div className="table-wrapper">
        <table className="listings-table">
          <thead>
            <tr>
              <th>Listing</th>
              <th>Owner</th>
              <th>Location</th>
              <th>Category</th>
              <th>Price</th>
              <th>Guests</th>
            </tr>
          </thead>

          <tbody>
            {listings.map((listing) => (
              <tr key={listing._id}>
                <td data-label="Listing">
                  <div className="listing-cell">
                    <img
                      src={
                        listing.image?.[0]?.url ||
                        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400"
                      }
                      alt={listing.title}
                      className="ListingTable-listing-image"
                    />

                    <div className="listing-info">
                      <Link
                        to={`/listings/${listing._id}`}
                        className="listing-title"
                      >
                        {listing.title}
                      </Link>
                      <span className="listing-id">
                        #{listing._id.slice(-6)}
                      </span>
                    </div>
                  </div>
                </td>

                <td data-label="Owner">
                  <div className="owner-cell">
                    <span className="owner-name">
                      {listing.owner?.name || "Unknown"}
                    </span>
                    <span className={`role-badge ${listing.owner?.role || "user"}`}>
                      {listing.owner?.role || "user"}
                    </span>
                  </div>
                </td>

                <td data-label="Location">
                  {listing.location}, {listing.country}
                </td>

                <td data-label="Category">
                  <span className="category-badge">{listing.category}</span>
                </td>

                <td data-label="Price">
                  ₹{Number(listing.price || 0).toLocaleString("en-IN")}
                </td>

                <td data-label="Guests">{listing.maxGuests}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ListingsTable;
