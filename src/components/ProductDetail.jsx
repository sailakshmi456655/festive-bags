import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { products } from "../data/products";
import { useCart } from "../components/CartContext";

export default function ProductDetail() {
    const { handle } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const product = products.find((p) => p.handle === handle);

    const [activeImg, setActiveImg] = useState(
        product?.images?.[0] || product?.image
    );
    const [qty, setQty] = useState(1);
    const [open, setOpen] = useState(null);

    if (!product) return <h2>Product not found</h2>;

    const related = products
        .filter((p) => p.handle !== product.handle)
        .slice(0, 1);

    const toggle = (section) =>
        setOpen(open === section ? null : section);

    return (
        <div className="product-detail-page">
            {/* LEFT : IMAGE SECTION */}
            <div className="product-images">
                <div className="main-image">
                    {product.discount && (
                        <div className="tag">SAVE {product.discount}%</div>
                    )}
                    <img src={activeImg} alt={product.title} />
                </div>
                <div className="product-images">
                    <div className="main-image">
                        {product.discount && (
                            <div className="tag">SAVE {product.discount}%</div>
                        )}
                        <img src={activeImg} alt={product.title} />
                    </div>
                </div>

                <div className="thumbs">
                    {product.images?.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            onClick={() => setActiveImg(img)}
                            className={activeImg === img ? "active" : ""}
                        />
                    ))}
                </div>
            </div>

            {/* RIGHT : PRODUCT INFO */}
            <div className="product-info">
                {/* PRICE */}
                <div className="price-section">
                    <h1 className="product-title">{product.title}</h1>

                    <div className="price-row">
                        <div className="mrp-row">
                            <span className="mrp-label">MRP</span>
                            <span className="mrp-value">₹ {product.mrp}</span>
                        </div>
                        <div className="selling-price">₹ {product.price}</div>
                    </div>

                    <p className="tax-text">(Inclusive of all taxes)</p>
                </div>

                {/* QTY */}
                <div className="pd-qty">
                    <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(qty + 1)}>+</button>
                </div>

                {/* BUTTONS */}
                <button
                    className="add-cart"
                    onClick={() => addToCart(product, qty)}
                >
                    ADD TO CART
                </button>

                <button
                    className="buy-now"
                    onClick={() => {
                        addToCart(product, qty);
                        navigate("/checkout");
                    }}
                >
                    BUY IT NOW
                </button>

                {/* ACCORDION */}
                <div className="accordion">
                    {["DESCRIPTION", "SHIPPING & DELIVERY", "RETURNS"].map((item) => (
                        <div key={item} className="accordion-item">
                            <div
                                className="accordion-header"
                                onClick={() => toggle(item)}
                            >
                                {item}
                                <span>{open === item ? "−" : "+"}</span>
                            </div>

                            {open === item && (
                                <div className="accordion-body">
                                    {item === "DESCRIPTION" &&
                                        "Premium handcrafted Tiger Marrón product."}
                                    {item === "SHIPPING & DELIVERY" &&
                                        "Ships within 3–5 business days."}
                                    {item === "RETURNS" &&
                                        "Easy 7-day return policy."}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* PAIRS WELL WITH */}
                <div className="pairs">
                    <h4>PAIRS WELL WITH</h4>

                    {related.map((r) => (
                        <div key={r.handle} className="pair-card">
                            <img src={r.image} alt={r.title} />
                            <div>
                                <p>{r.title}</p>
                                <p>₹ {r.price}</p>
                            </div>
                            <button onClick={() => addToCart(r, 1)}>
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}