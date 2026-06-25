import { useState } from "react";


import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
  <>
    <nav className="navbar">
      <div className="navbar__logo">
        <h2>Logo</h2>
      </div>

      <div className="navbar__search">
        <input type="text" placeholder="Search" />
        <button>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Search_Icon.svg"
            alt="Search"
          />
        </button>
      </div>      
    </nav>
  </>
  );
}