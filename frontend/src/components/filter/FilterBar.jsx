import "./FilterBar.css";
import {
  Search,
  SlidersHorizontal,
  House,
  Trees,
  Mountain,
  Building2,
  Waves,
  Tent,
} from "lucide-react";

function FilterBar() {
  return (
      <section className="filter-bar">

      {/* Search */}

      <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search destination, property..."
            />

          <button className="search-btn">
             Search
          </button>
      </div>
      {/* Categories */}

      <div className="category-list">

        <button className="category active">
          <House size={18} />
          <span>All</span>
        </button>

        <button className="category">
          <Waves size={18} />
          <span>Beach</span>
        </button>

        <button className="category">
          <Mountain size={18} />
          <span>Mountain</span>
        </button>

        <button className="category">
          <Trees size={18} />
          <span>Cabin</span>
        </button>

        <button className="category">
          <Building2 size={18} />
          <span>Apartment</span>
        </button>

        <button className="category">
          <Tent size={18} />
          <span>Camping</span>
        </button>

      </div>

      {/* Bottom Filters */}

      <div className="filter-controls">

        <select>
          <option>Country</option>
          <option>India</option>
          <option>UAE</option>
          <option>Switzerland</option>
          <option>Greece</option>
        </select>

        <select>
          <option>Price</option>
          <option>₹0 - ₹100</option>
          <option>₹100 - ₹250</option>
          <option>₹250+</option>
        </select>

        <button className="filter-btn">
          <SlidersHorizontal size={18} />
          Filters
        </button>

      </div>

    </section>
  );
}

export default FilterBar;