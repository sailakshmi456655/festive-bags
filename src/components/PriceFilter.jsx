import { useState } from "react";

export default function PriceFilter({ min = 0, max = 10000, onChange }) {
    const [price, setPrice] = useState(max);

    const handleSlider = (e) => {
        const value = Number(e.target.value);
        setPrice(value);
        onChange?.({ min: 0, max: value });
    };

    const handleInput = (e) => {
        const value = Number(e.target.value);
        setPrice(value);
        onChange?.({ min: 0, max: value });
    };

    return (
        <div className="price-filter">
            <h4>PRICE</h4>

            <input
                type="range"
                min={min}
                max={max}
                value={price}
                onChange={handleSlider}
                className="price-slider"
            />

            <div className="price-inputs">
                <input type="number" value={0} disabled />
                <span>to</span>
                <input
                    type="number"
                    value={price}
                    onChange={handleInput}
                />
            </div>
        </div>
    );
}