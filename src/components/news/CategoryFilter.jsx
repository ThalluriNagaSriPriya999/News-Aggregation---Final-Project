 import { NavLink } from "react-router-dom";
import React from "react";

const categories = [
  "general",
  "business",
  "technology",
  "sports",
  "health",
  "science",
  "entertainment",
];

export default function CategoryFilter() {
  return (
    <section className="category-filter" aria-label="News Categories">
      {categories.map((cat) => (
        <NavLink
          key={cat}
          to={cat === "general" ? "/" : `/category/${cat}`}
          className={({ isActive }) =>
            isActive ? "category-btn active" : "category-btn"
          }
        >
          {cat.toUpperCase()}
        </NavLink>
      ))}
    </section>
  );
}