import { useState } from "react";

export default function SidebarFilters({ onFilterChange }) {
    const [inStock, setInStock] = useState(false);
    const [price, setPrice] = useState(8000);

    // notify parent
    const updateFilters = (stock, priceValue) => {
        onFilterChange({
            inStock: stock,
            min: 0,
            max: priceValue,
        });
    };

    return (
        <aside className="filters">
            {/* AVAILABILITY */}
            <div className="filter-header">
                AVAILABILITY <span className="arrow">⌃</span>
            </div>

            <div className="availability-row">
                <input
                    type="checkbox"
                    id="stock"
                    checked={inStock}
                    onChange={(e) => {
                        setInStock(e.target.checked);
                        updateFilters(e.target.checked, price);
                    }}
                />
                <label htmlFor="stock">In stock only</label>
            </div>

            <div className="filter-divider"></div>

            {/* PRICE */}
            <div className="filter-header">
                PRICE <span className="arrow">⌃</span>
            </div>

            <input
                type="range"
                className="price-range"
                min="0"
                max="8000"
                value={price}
                onChange={(e) => {
                    setPrice(e.target.value);
                    updateFilters(inStock, e.target.value);
                }}
            />

            <div className="price-inputs">
                <input className="price-box" value="0" readOnly />
                <span className="to">to</span>
                <input className="price-box" value={price} readOnly />
            </div>
        </aside>
    );
}