import { useState } from "react";
import { formateMoney } from "../../utils/money";
import axios from "axios";

export function Product({ product, loadCart, onSelectProduct }) {
  const [quantity, setQuantity] = useState(1);
  const [word, setWord] = useState(false);

  const addToCart = async () => {
    await axios.post('/api/cart-items', {
      productId: product.id,
      quantity
    });
    await loadCart();
    setWord(true);
    setTimeout(() => {
      setWord(false);
    }, 2000);
  };

  const selectQuantity = (event) => {
    const quantitySelected = Number(event.target.value);
    setQuantity(quantitySelected);
  };

  return (
    <div
      className="product-container"
      onClick={() => onSelectProduct && onSelectProduct(product)}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-image-container">
        <img loading="lazy" decoding="async" className="product-image" src={product.image} />
      </div>

      <div className="product-name limit-text-to-2-lines">
        {product.name}
      </div>

      <div className="product-rating-container">
        <img loading="lazy" decoding="async"
          className="product-rating-stars"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`}
        />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">
        {formateMoney(product.priceCents)}
      </div>

      <div
        className="product-quantity-container"
        onClick={(e) => e.stopPropagation()}
      >
        <select value={quantity} onChange={selectQuantity}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className="added-to-cart" style={{ opacity: word ? 1 : 0 }}>
        <img loading="lazy" decoding="async" src="images/icons/checkmark.png" />
        Added
      </div>

      <button
        className="add-to-cart-button button-primary"
        onClick={(e) => {
          e.stopPropagation();
          addToCart();
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}