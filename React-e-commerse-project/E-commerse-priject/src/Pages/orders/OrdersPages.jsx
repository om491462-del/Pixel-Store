import axios from 'axios';
import { useState, useEffect, Fragment } from 'react';
import { Header } from '../../compents/header';
import './OrdersPage.css';
import dayjs from 'dayjs';
import { formateMoney } from '../../utils/money';

export function OrdersPage({ cart, searchWord, setSearchWord, loadCart }) {
  const [orders, setOrders] = useState([]);
  const [addedKey, setAddedKey] = useState(null);

  useEffect(() => {
    const loadOrderData = async () => {
      const response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    };
    loadOrderData();
  }, []);

  const addToCart = async (productId, uniqueKey) => {
    await axios.post('/api/cart-items', {
      productId,
      quantity: 1
    });
    await loadCart();

    setAddedKey(uniqueKey);
    setTimeout(() => {
      setAddedKey(null);
    }, 2000);
  };

  return (
    <>
      <title>Orders</title>
      <Header cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{dayjs(order.orderTimeMs).format('MMMM D')}</div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{formateMoney(order.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>

                <div className="order-details-grid">
                  {order.products.map((orderProduct) => {
                    const uniqueKey = `${order.id}-${orderProduct.product.id}`;
                    const isAdded = addedKey === uniqueKey;

                    return (
                      <Fragment key={orderProduct.product.id}>
                        <div className="product-image-container">
                          <img loading="lazy" decoding="async" src={orderProduct.product.image} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">
                            {orderProduct.product.name}
                          </div>
                          <div className="product-delivery-date">
                            Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
                          </div>
                          <div className="product-quantity">
                            Quantity: {orderProduct.quantity}
                          </div>
                          <button
                            className="buy-again-button button-primary"
                            onClick={() => addToCart(orderProduct.product.id, uniqueKey)}
                          >
                            {isAdded ? (
                              <span className="buy-again-message">Added ✓</span>
                            ) : (
                              <>
                                <img loading="lazy" decoding="async" className="buy-again-icon" src="images/icons/buy-again.png" />
                                <span className="buy-again-message">Add to Cart</span>
                              </>
                            )}
                          </button>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}