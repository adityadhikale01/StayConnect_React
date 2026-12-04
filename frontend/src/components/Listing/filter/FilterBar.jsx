import { Form, useNavigate, useSubmit } from "react-router-dom";
import {
  Search,
  House,
  Waves,
  Mountain,
  Building2,
  Tent,
  Hotel,
  TreePalm,
  Filter,
  Heart,
} from "lucide-react";

import "./FilterBar.css";

const CATEGORIES = [
  { id: "all", label: "All", value: "", Icon: House },
  { id: "beach", label: "Beach", value: "Beach", Icon: Waves },
  { id: "mountain", label: "Mountain", value: "Mountain", Icon: Mountain },
  { id: "apartment", label: "Apartment", value: "Apartment", Icon: Building2 },
  { id: "villa", label: "Villa", value: "Villa", Icon: Hotel },
  { id: "camping", label: "Camping", value: "Camping", Icon: Tent },
  { id: "farm", label: "Farm", value: "Farm", Icon: TreePalm },
];

export default function FilterBar({ filters = {} }) {
  const navigate = useNavigate();
  const submit = useSubmit();

  function handleReset() {
    navigate("/listings");
  }

  function handleAutoSubmit(event) {
    submit(event.currentTarget.form);
  }

  function toggleSavedFilter() {
    const params = new URLSearchParams(window.location.search);
    if (filters.saved) {
      params.delete("saved");
    } else {
      params.set("saved", "true");
    }
    const qs = params.toString();
    navigate(qs ? `/listings?${qs}` : "/listings");
  }

  const formKey = JSON.stringify({
    search: filters.search || "",
    category: filters.category || "",
    country: filters.country || "",
    price: filters.price || 0,
    guests: filters.guests || 0,
    sort: filters.sort || "",
  });

  return (
    <section className="filter-bar-container">
      <Form
        key={formKey}
        className="filter-form"
        method="get"
        action="/listings"
      >
        {filters.saved && <input type="hidden" name="saved" value="true" />}

        {/* ================= Search ================= */}
        <div className="search-wrapper">
          <Search size={20} />

          <input
            type="text"
            name="search"
            defaultValue={filters.search || ""}
            placeholder="Search destination, city, or property..."
          />

          <button type="submit" className="search-btn">
            Search
          </button>
        </div>

        {/* ================= Categories ================= */}
        <div className="category-row">
          {CATEGORIES.map(({ id, label, value, Icon }) => (
            <div key={id} className="category-chip-item">
              <input
                type="radio"
                id={id}
                name="category"
                value={value}
                defaultChecked={(filters.category || "") === value}
                onChange={handleAutoSubmit}
              />
              <label htmlFor={id} className="category">
                <Icon size={18} />
                {label}
              </label>
            </div>
          ))}

          <button
            type="button"
            className={`category saved-filter-pill ${filters.saved ? "is-active" : ""}`}
            onClick={toggleSavedFilter}
          >
            <Heart
              size={18}
              fill={filters.saved ? "currentColor" : "none"}
            />
            Saved
          </button>
        </div>

        {/* ================= Filters ================= */}
        <div className="filter-row">
          <div className="filter-group">
            <label htmlFor="filter-country">Country</label>
            <select
              id="filter-country"
              name="country"
              defaultValue={filters.country || ""}
              onChange={handleAutoSubmit}
            >
              <option value="">All Countries</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="France">France</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-price">Minimum Price</label>
            <select
              id="filter-price"
              name="price"
              defaultValue={filters.price ? String(filters.price) : ""}
              onChange={handleAutoSubmit}
            >
              <option value="">Any Price</option>
              <option value="1000">₹1,000+</option>
              <option value="3000">₹3,000+</option>
              <option value="5000">₹5,000+</option>
              <option value="10000">₹10,000+</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-guests">Guests</label>
            <select
              id="filter-guests"
              name="guests"
              defaultValue={filters.guests ? String(filters.guests) : ""}
              onChange={handleAutoSubmit}
            >
              <option value="">Any Guests</option>
              <option value="1">1+ Guest</option>
              <option value="2">2+ Guests</option>
              <option value="3">3+ Guests</option>
              <option value="4">4+ Guests</option>
              <option value="5">5+ Guests</option>
              <option value="6">6+ Guests</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-sort">Sort By</label>
            <select
              id="filter-sort"
              name="sort"
              defaultValue={filters.sort || ""}
              onChange={handleAutoSubmit}
            >
              <option value="">Recommended</option>
              <option value="priceLow">Price : Low to High</option>
              <option value="priceHigh">Price : High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* ================= Buttons ================= */}
        <div className="filter-actions">
          <button
            type="button"
            className="reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>

          <button type="submit" className="apply-btn">
            <Filter size={18} />
            Apply Filters
          </button>
        </div>
      </Form>
    </section>
  );
}
