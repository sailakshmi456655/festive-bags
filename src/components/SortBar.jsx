import { useState } from "react";

export default function SortBar({ onSortChange }) {
    const [view, setView] = useState("grid");
    const [open, setOpen] = useState(false);

    const handleSort = (type) => {
        onSortChange(type);
        setOpen(false);
    };

    return (
        <div className="sort-bar">
            <div className="view-icons">
                <div
                    className={`icon ${view === "grid" ? "active" : ""}`}
                    onClick={() => setView("grid")}
                />
                <div
                    className={`icon ${view === "compact" ? "active" : ""}`}
                    onClick={() => setView("compact")}
                />
            </div>

            <div className="sort-wrapper">
                <div className="sort-trigger" onClick={() => setOpen(!open)}>
                    SORT BY ⌃
                </div>

                {open && (
                    <div className="sort-dropdown">
                        <div className="sort-item" onClick={() => handleSort("default")}>
                            Featured
                        </div>
                        <div className="sort-item" onClick={() => handleSort("default")}>
                            Best selling
                        </div>
                        <div className="sort-item" onClick={() => handleSort("Alphabetically, A-Z")}>
                            Alphabetically, A-Z
                        </div><div className="sort-item" onClick={() => handleSort("Alphabetically, Z-A")}>
                            Alphabetically, Z-A
                        </div>
                        <div className="sort-item" onClick={() => handleSort("price-low")}>
                            Price, low to high
                        </div>
                        <div className="sort-item" onClick={() => handleSort("price-high")}>
                            Price, high to low
                        </div>
                        <div className="sort-item" onClick={() => handleSort("Date, old to new")}>
                            Date, old to new
                        </div>
                        <div className="sort-item" onClick={() => handleSort("Date, new to old")}>
                            Date, new to old
                        </div>


                    </div>
                )}
            </div>
        </div>
    );
}