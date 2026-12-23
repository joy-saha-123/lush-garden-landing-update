import { useState } from "react";

const OfferCard = ({
  title,
  price,
  oldPrice,
  image,
  featured = false,
  onBuyNow,
}) => {
  const [liked, setLiked] = useState(featured);
  const [activeBuy, setActiveBuy] = useState(featured);

  const handleBuy = () => {
    setActiveBuy(true);
    if (onBuyNow) onBuyNow({ title, price });
  };

  return (
    <div className="offer-card group rounded-xl bg-white overflow-hidden shadow-md">
      {/* Image box */}
      <div className="relative h-56 w-full overflow-hidden bg-[#ececec]">
        {image ? (
          <img
            src={image}
            alt={title}
            className="offer-card-img h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
            No image
          </div>
        )}

        {/* Top-right heart button */}
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={`Favorite ${title}`}
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm hover:scale-105 transition cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 transition-colors"
            fill={liked ? "#285a43" : "none"}
            stroke={liked ? "#285a43" : "#4b5563"}
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      {/* Bottom info & Buy Now */}
      <div className="flex items-end justify-between gap-3 px-4 py-3.5 bg-white">
        <div className="min-w-0">
          <h3 className="font-semibold text-[15px] text-gray-900 truncate">
            {title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs">
            {oldPrice && (
              <span className="text-gray-400 line-through">{oldPrice}</span>
            )}
            <span className="font-semibold text-gray-800">{price}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBuy}
          className={`shrink-0 rounded-md px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
            activeBuy
              ? "bg-primary text-white border border-primary"
              : "bg-white text-gray-700 border border-gray-300 hover:border-primary hover:bg-primary hover:text-white"
          }`}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default OfferCard;