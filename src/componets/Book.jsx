

import React, { useState } from "react";

function Book({
  imgsrc,
  name,
  writer,
  price,
  read,
  setCartCount,
  setTotalPrice,
  setWishlistCount,
}) {
  const [count, setCount] = useState(0);
  const [wishlist, setWishlist] = useState(false);
console.log("Wishlist Function:", setWishlistCount);

  const increase = () => {
    setCount((prev) => prev + 1);

    if (setCartCount) {
      setCartCount((prev) => prev + 1);
    }

    if (setTotalPrice) {
      setTotalPrice((prev) => prev + price);
    }
  };

 const decrease = () => {
  if (count > 0) {
    setCount((prev) => prev - 1);
    setCartCount((prev) => prev - 1);
    setTotalPrice((prev) => prev - price);
  }
};

  const toggleWishlist = () => {
    if (!wishlist) {
      setWishlist(true);

      if (setWishlistCount) {
        setWishlistCount((prev) => prev + 1);
      }
    } else {
      setWishlist(false);

      if (setWishlistCount) {
        setWishlistCount((prev) => prev - 1);
      }
    }
  };

  return (
    <div className="card">
      <img src={imgsrc} alt={name} />

      <h3>{name}</h3>

      <p>{writer}</p>

      <h4>₹{price}</h4>

      <a href={read} target="_blank" rel="noopener noreferrer">
        Read 📖
      </a>

      {
  count === 0 ? (
    <button className="add-cart-btn" onClick={increase}>
      🛒 Add to Cart
    </button>
  ) : (
    <div className="cart-controls">
      <button onClick={decrease}>−</button>
      <span>{count}</span>
      <button onClick={increase}>+</button>
    </div>
  )
}
      <button
        className={`wishlist-btn ${wishlist ? "active" : ""}`}
        onClick={toggleWishlist}
      >
        {wishlist ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
      </button>
    </div>
  );
}

export default Book;