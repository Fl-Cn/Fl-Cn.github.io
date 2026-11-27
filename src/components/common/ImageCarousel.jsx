import { useState } from "react";
import "./ImageCarousel.css";

export default function ImageCarousel({ images = [] }) {
    const [index, setIndex] = useState(0);

    if (!images || images.length === 0) return null;

    const hasMultiple = images.length > 1;

    const prev = () => {
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    };

    const next = () => {
        setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    };

    return (
        <div className="carousel">
            {/* Main image */}
            <div className="carousel-main">
                {hasMultiple && (
                    <button className="carousel-btn left" onClick={prev}>
                        ‹
                    </button>
                )}

                <img
                    src={images[index]}
                    alt={`slide-${index}`}
                    className="carousel-image"
                />

                {hasMultiple && (
                    <button className="carousel-btn right" onClick={next}>
                        ›
                    </button>
                )}
            </div>

            {/* Thumbnails */}
            {hasMultiple && (
                <div className="carousel-thumbnails">
                    {images.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            alt={`thumb-${i}`}
                            className={`thumbnail ${i === index ? "active" : ""}`}
                            onClick={() => setIndex(i)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}