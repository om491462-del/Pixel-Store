import axios from "axios";
import { formateMoney } from "../../utils/money";
import { useState } from "react";

export function CartItemDetails({ cartItem, loadCart }) {
    const [showBar, setShowBar] = useState(false);
    const [newQuantity, setNewQuantity] = useState(cartItem.quantity);

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    };

    const handleUpdate = async () => {
        if (showBar) {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: Number(newQuantity)
            });
            await loadCart();
        }
        setShowBar(!showBar);
    };

    return (
        <>
            <img loading="lazy" decoding="async" className="product-image" src={cartItem.product.image} />
            <div className="cart-item-details">
                <div className="product-name">{cartItem.product.name}</div>
                <div className="product-price">
                    {formateMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity:{" "}
                        {showBar ? (
                            <input
                                className="barInput"
                                type="number"
                                style={{ width: 50 }}
                                value={newQuantity}
                                onChange={(e) => setNewQuantity(e.target.value)}
                            />
                        ) : (
                            <span className="quantity-label">{cartItem.quantity}</span>
                        )}
                    </span>
                    <span
                        className="update-quantity-link link-primary"
                        onClick={handleUpdate}
                        style={{
                            color: '#2563eb',
                            cursor: 'pointer',
                            marginLeft: '8px',
                            fontWeight: '600',
                            fontSize: '15px'
                        }}
                    >
                        Update
                    </span>
                    <span
                        className="delete-quantity-link link-primary"
                        onClick={deleteCartItem}
                        style={{
                            color: '#2563eb',
                            cursor: 'pointer',
                            marginLeft: '8px',
                            fontWeight: '600',
                            fontSize: '15px'
                        }}
                    >
                        Delete
                    </span>
                </div>
            </div>
        </>
    );
}