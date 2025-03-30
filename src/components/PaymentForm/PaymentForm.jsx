import React from "react";

import MoneyInput from "../MoneyInput/MoneyInput.jsx";
import ChoiceRow from "../ChoiceRow/ChoiceRow.jsx";
import CommentInput from "../CommentInput/CommentInput.jsx";
import PaymentButton from "../PaymentButton/PaymentButton.jsx";

const PaymentForm = ({sum, comment, setComment, shakeEffect, formatNumber, handleAddASum, handleSumChange, handlePayment}) => (
    <div>
        <div className="gradient-container">
            <div className="field-title">
                Сума поповнення
                <img className="money-emoji" src="https://send.monobank.ua/img/money.png" alt=""/>
            </div>

            <MoneyInput sum={sum} handleSumChange={handleSumChange} shakeEffect={shakeEffect} />

            <div className={`money-input-subtitle ${shakeEffect ? 'shakeEffect' : ''}`}>
                {sum > 9 ? " " : "Сума повинна бути від 10 ₴ до 29 999 ₴"}
            </div>

            <ChoiceRow handleAddASum={handleAddASum}  formatNumber={formatNumber} />
        </div>

        <CommentInput comment={comment} setComment={setComment} />
        <PaymentButton handlePayment={handlePayment} />
    </div>
);

export default PaymentForm;
