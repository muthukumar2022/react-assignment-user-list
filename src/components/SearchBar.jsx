import React from "react";
import "./SearchBar.css";

function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        className="search-input"
      />
      <span className="search-icon">
        <i class="bi bi-search"></i>
      </span>
    </div>
  );
}

export default SearchBar;
