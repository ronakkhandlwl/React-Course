import dayjs from 'dayjs'
import { formatMoney } from '../../utils/money'

export function DeliveryOptions({ deliveryOptions, item }) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((option) => {
                let priceString = 'Free Shipping';
                if (option.priceCents > 0) {
                    priceString = `$${formatMoney(option.priceCents)} - Shipping`
                }
                return (
                    <div key={option.id}>
                        <div className="delivery-option">
                            <input type="radio"
                                defaultChecked={option.id === item.deliveryOptionId}
                                className="delivery-option-input" name={`delivery-option-${item.productId}`} />

                            <div>
                                <div className="delivery-option-date">
                                    {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                </div>
                                <div className="delivery-option-price">
                                    {priceString}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}