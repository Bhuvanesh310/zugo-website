
import { motion } from "framer-motion";

function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <div className="portfolio-filter">
      {categories.map((category) => {
        const active = activeCategory === category;

        return (
          <button
            key={category}
            className={`portfolio-filter__button ${
              active ? "active" : ""
            }`}
            onClick={() => onCategoryChange(category)}
          >
            {category === "All" ? "ALL PROJECTS" : category.replace(/ Videos$/i, "")}

            {active && (
              <motion.span
                className="portfolio-filter__indicator"
                layoutId="portfolio-filter-indicator"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
