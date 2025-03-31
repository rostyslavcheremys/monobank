import React from 'react';

import './PaymentButton.css';

import { FcGoogle } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';

const PaymentButton = ({handlePayment}) => (
    <div className="payment-buttons">
        <div className="mono-pay shown" aria-label="Mono Pay" onClick={handlePayment}>
            <img className="logo" src="https://send.monobank.ua/img/mono_pay.svg" alt="Mono Pay" />
        </div>

        <div className="google-pay shown" aria-label="Google Pay" onClick={handlePayment}>
            <FcGoogle className="FAIcons"/>
            Pay
        </div>

        <div className="apple-pay shown" aria-label="Apple Pay" onClick={handlePayment}>
            <FaApple className="FAIcons" color="#fff"/>
            Pay
        </div>
    </div>
);

export default PaymentButton;