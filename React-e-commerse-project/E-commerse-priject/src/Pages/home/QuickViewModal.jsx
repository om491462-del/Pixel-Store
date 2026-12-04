import { useState } from "react";
import './QuickViewModal.css'
import axios from "axios";
 export function QuickViewModal({product , onClose , loadCart}){
    const[quantity , setQuantity]=useState(1);
    const [added , setAdded]= useState(false);
    if (!product) return null;
    const handleAddToCart  = async()=>{
        if (!loadCart) return;
        await axios.post('/api/cart-items',{
            productId : product.id,
            quantity: quantity
        });
        await loadCart();
        setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    }
    return(
        <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          ×
        </button>

        <div className="modal-image-side">
          <img loading="lazy" decoding="async" src={product.image} alt={product.name} />
        </div>

        <div className="modal-details-side">
          {product.category && (
            <span className="modal-category-badge">{product.category}</span>
          )}

          <h2 className="modal-title">{product.name}</h2>

          <div className="modal-rating">
            <span className="modal-stars">★ {product.rating.stars}</span>
            <span className="modal-reviews">
              ({product.rating.count} reviews)
            </span>
          </div>

          <div className="modal-price">
            ${(product.priceCents / 100).toFixed(2)}
          </div>

          <p className="modal-description">
            {product.description ||
              'High-quality product crafted for everyday durability and performance.'}
          </p>

          {product.keywords && product.keywords.length > 0 && (
            <div className="modal-tags">
              {product.keywords.map((tag) => (
                <span key={tag} className="modal-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {loadCart && (
            <div className="modal-actions">
              <select
                className="modal-qty-select"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>

              <button className="modal-add-btn" onClick={handleAddToCart}>
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
    