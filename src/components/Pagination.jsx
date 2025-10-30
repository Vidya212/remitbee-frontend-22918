import React from "react";

const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  const handleClick = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 80, behavior: "smooth" });
  };

  const render = () => {
    const pages = [];
    // show up to 5 page buttons, center around current
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + 4);
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handleClick(i)}
          className={`page-btn ${currentPage === i ? "active" : ""}`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div className="pagination-container" aria-label="pagination">
      <button className="page-btn" onClick={() => handleClick(1)} disabled={currentPage === 1}>⟪</button>
      <button className="page-btn" onClick={() => handleClick(currentPage - 1)} disabled={currentPage === 1}>‹</button>

      {render()}

      <button className="page-btn" onClick={() => handleClick(currentPage + 1)} disabled={currentPage === totalPages}>›</button>
      <button className="page-btn" onClick={() => handleClick(totalPages)} disabled={currentPage === totalPages}>⟫</button>
    </div>
  );
};

export default Pagination;
