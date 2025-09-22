import { CartItemDetail } from './cartItemDetail'

export function OrderSummary({ deliveryOptions, cart, loadCart }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((item) => {
                return (
                    <CartItemDetail key={item.id} item={item} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                )
            })}

        </div>
    )
}