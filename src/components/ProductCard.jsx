import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ProductCard({ product }) {
    const [hover, setHover] = useState(false);
    const navigate = useNavigate();

    return (
        <div
            className="product-card"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={() => navigate(`/product/${product.handle}`)}
        >
            {product.discount && (
                <div className="tag">SAVE {product.discount}%</div>
            )}

            <img
                src={hover ? product.hoverImage : product.image}
                alt={product.title}
            />

            <h3>{product.title}</h3>
            <p>{product.price}</p>
        </div>
    );
}