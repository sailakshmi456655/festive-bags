import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid({ filters, sortType }) {
    const parsePrice = (price) => {
        if (!price) return 0;
        if (typeof price === "number") return price;
        return Number(price.replace(/[₹, ]/g, ""));
    };

    let list = products.filter((p) => {
        const price = parsePrice(p.price);
        return price >= filters.min && price <= filters.max;
    });

    if (sortType === "price-low") {
        list = [...list].sort(
            (a, b) => parsePrice(a.price) - parsePrice(b.price)
        );
    }

    if (sortType === "price-high") {
        list = [...list].sort(
            (a, b) => parsePrice(b.price) - parsePrice(a.price)
        );
    }

    return (
        <div className="product-grid">
            {list.length === 0 ? (
                <p>No products found</p>
            ) : (
                list.map((p, i) => <ProductCard key={i} product={p} />)
            )}
        </div>
    );
}