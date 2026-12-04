import { DeliveryOptions } from "./DeliveryOption";
import { CartItemDetails } from "./CartItemDeails";
import { DeliveryDate } from "./DeliveryDate";

export function OrderSummary({ cart, deliveryOptions ,loadCart}) {
    return (
        <div className="order-summary">
            {
            deliveryOptions.length > 0 && cart.map((cartItem) => {
                const selectDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return deliveryOption.id === cartItem.deliveryOptionId;
                })
                return (
                    <div key={cartItem.productId} className="cart-item-container">
                      <DeliveryDate selectDeliveryOption={selectDeliveryOption}/>

                        <div className="cart-item-details-grid">

                            <CartItemDetails cartItem={cartItem} loadCart={loadCart} />
                            <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
                        </div>
                    </div>
                );
            })}

        </div>
    )
}