import React from "react";

import './PaymentForm.css';

import MoneyInput from "../MoneyInput/MoneyInput.jsx";
import ChoiceRow from "../ChoiceRow/ChoiceRow.jsx";
import CommentInput from "../CommentInput/CommentInput.jsx";
import PaymentButton from "../PaymentButton/PaymentButton.jsx";

const PaymentForm = ({sum, comment, setComment, shakeEffect, formatNumber, handleAddASum, handleSumChange, handlePayment}) => (
    <div>
        <div className="gradient-container">
            <MoneyInput sum={sum} handleSumChange={handleSumChange} shakeEffect={shakeEffect} />
            <ChoiceRow handleAddASum={handleAddASum}  formatNumber={formatNumber} />
        </div>

        <CommentInput comment={comment} setComment={setComment} />
        <PaymentButton handlePayment={handlePayment} />
    </div>
);

export default PaymentForm;
