import { useState } from "react";
import CollectionBanner from "../components/CollectionBanner";
import SidebarFilters from "../components/SideBarFilters";
import SortBar from "../components/SortBar";
import ProductGrid from "../components/ProductGrid";

export default function FestiveBags() {
    const [filters, setFilters] = useState({
        min: 0,
        max: 8000,
    });

    const [sortType, setSortType] = useState("default");

    return (
        <>
            <CollectionBanner />
            <SortBar onSortChange={setSortType} />

            <div className="content">
                <SidebarFilters onFilterChange={setFilters} />
                <ProductGrid filters={filters} sortType={sortType} />
            </div>
        </>
    );
}