import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import {
    incrementQuantity,
    decrementQuantity,
    removeFromCart
} from '../redux/actions';

const Cart = () => {
    const cartItems = useSelector((state) => state.cartItems);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {
        return (
            <main className="cart-page">
                <h2>Кошик</h2>
                <p className="empty-cart">Ваш кошик наразі порожній.</p>
                <PrimaryButton onClick={() => navigate('/catalog')}>
                    Перейти до каталогу
                </PrimaryButton>
            </main>
        );
    }

    return (
        <main className="cart-page">
            <h2>Кошик</h2>

            <div className="cart-list">
                {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                        <div className="cart-item-info">
                            <h3>{item.name}</h3>
                            <p className="cart-item-meta">
                                {item.type} • {item.price} грн / шт.
                            </p>
                        </div>

                        <div className="cart-item-controls">
                            <button
                                type="button"
                                className="qty-btn"
                                onClick={() => dispatch(decrementQuantity(item.id))}
                            >
                                -
                            </button>
                            <span className="cart-qty">{item.quantity}</span>
                            <button
                                type="button"
                                className="qty-btn"
                                onClick={() => dispatch(incrementQuantity(item.id))}
                            >
                                +
                            </button>
                            <span className="cart-item-subtotal">
                                {item.price * item.quantity} грн
                            </span>
                            <button
                                type="button"
                                className="remove-btn"
                                onClick={() => dispatch(removeFromCart(item.id))}
                            >
                                Видалити
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-summary">
                <p>
                    <strong>Усього товарів:</strong> {totalCount} шт.
                </p>
                <p className="cart-total">
                    <strong>Загальна сума:</strong> {totalPrice} грн
                </p>
            </div>
        </main>
    );
};

export default Cart;