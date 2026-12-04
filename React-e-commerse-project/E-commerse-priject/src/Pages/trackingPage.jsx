import axios from 'axios';
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import dayjs from 'dayjs';
import './tracking.css';
export function TrackingPage({cart}){
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const productId = searchParams.get('productId');

  const [orders , setOrders] = useState([])
  useEffect(()=>{
      const gettingTheData =async()=>{
        const response = await axios.get('/api/orders?expand=products')
        setOrders(response)
      }
      gettingTheData(); 
   })
  
    return(
        <>
        <div className="header">
      <div className="left-section" >
        <Link to="/" className="header-link">
                    <p className="logo" >
                        <span className="logo-pixel">Pixel</span>
                        <span className="logo-store"> Store</span>
                    </p>
                    <p className="mobile-logo">P</p>
                </Link>
      </div>

      <div className="right-section">
        <Link className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </Link>

        <Link className="cart-link header-link" to="/checkout">
          <img loading="lazy" decoding="async" className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">orders.quanr</div>
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>

    <div className="tracking-page">
      <div className="order-tracking">
        <Link className="back-to-orders-link link-primary" to="/orders">
          View all orders
        </Link>

        <div className="delivery-date">
          Arriving on Monday, June 13
        </div>

        <div className="product-info">
          Black and Gray Athletic Cotton Socks - 6 Pairs
        </div>

        <div className="product-info">
          Quantity: 1
        </div>

        <img loading="lazy" decoding="async" className="product-image" src="images/products/athletic-cotton-socks-6-pairs.jpg" />

        <div className="progress-labels-container">
          <div className="progress-label">
            Preparing
          </div>
          <div className="progress-label current-status">
            Shipped
          </div>
          <div className="progress-label">
            Delivered
          </div>
        </div>

        <div className="progress-bar-container">
          <div className="progress-bar"></div>
        </div>
      </div>
    </div>
    </>   
    )
}