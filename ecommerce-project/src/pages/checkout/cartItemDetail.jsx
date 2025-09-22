import dayjs from 'dayjs'
import axios from 'axios'
import { useState } from 'react'
import { formatMoney } from '../../utils/money'
import { DeliveryOptions } from './DeliveryOptions'

export function CartItemDetail({ item, deliveryOptions, loadCart }) {
    const [updating, setUpdating] = useState(false);
    const [quantity, setQuantity] = useState(item.quantity);

    async function handleUpdateClick() {
        if (updating) {
            await axios.put(`/api/cart-items/${item.productId}`, { quantity: quantity })
            await loadCart();
            setUpdating(false);
        } else {
            setUpdating(true);
        }
    }

    const selectedDeliveryOption = deliveryOptions.find((option) => {
        return option.id === item.deliveryOptionId
    });

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${item.productId}`)
        await loadCart();
    }

    return (
        <div className="cart-item-container">
            <div className="delivery-date">
                Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>

            <div className="cart-item-details-grid">
                <img className="product-image"
                    src={item.product.image} />

                <div className="cart-item-details">
                    <div className="product-name">
                        {item.product.name}
                    </div>
                    <div className="product-price">
                        {formatMoney(item.product.priceCents)}
                    </div>
                    <div className="product-quantity">
                        <span>
                            Quantity: <input type="text"
                                className='quantity-input'
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                style={{ opacity: updating ? 1 : 0 }} />
                            <span className="quantity-label" style={{ opacity: updating ? 0 : 1 }}>{item.quantity}</span>
                        </span>
                        <span className="update-quantity-link link-primary"
                            onClick={handleUpdateClick}>
                            Update
                        </span>
                        <span className="delete-quantity-link link-primary"
                            onClick={deleteCartItem}>
                            Delete
                        </span>
                    </div>
                </div>

                <DeliveryOptions deliveryOptions={deliveryOptions} item={item} loadCart={loadCart} />
            </div>
        </div>
    )
}