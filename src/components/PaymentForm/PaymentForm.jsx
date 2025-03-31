import React, { useState } from 'react';

import './PaymentForm.css';

import ChoiceRow from '../ChoiceRow/ChoiceRow.jsx';
import MoneyInput from '../MoneyInput/MoneyInput.jsx';
import CommentInput from '../CommentInput/CommentInput.jsx';
import PaymentButton from '../PaymentButton/PaymentButton.jsx';

import { useAddSum } from '../../hooks/useAddSum.jsx';
import { usePayment } from '../../hooks/usePayment.jsx';
import { useSumInput } from '../../hooks/useSumInput.jsx';
import { useShakeEffect } from '../../hooks/useShakeEffect.jsx';

import { getShakeEffect } from '../../utils/getShakeEffect.jsx';
import { getFormattedNumber } from '../../utils/getFormattedNumber.jsx';

const PaymentForm = ({ accumulated, setAccumulated }) => {
    const [comment, setComment] = useState("");
    const [sum, setSum, handleSumChange] = useSumInput(0);
    const [shakeEffect, triggerShake] = useShakeEffect(false);

    const handleAddASum = useAddSum(sum, setSum);
    const { handlePayment } =
        usePayment(sum, setSum, accumulated, setAccumulated, comment, setComment, triggerShake, getFormattedNumber);

    return (
        <div>
            <div className="gradient-container">
                <MoneyInput sum={sum} handleSumChange={handleSumChange} shakeEffect={getShakeEffect(shakeEffect)} />
                <ChoiceRow handleAddASum={handleAddASum} formatNumber={getFormattedNumber} />
            </div>

            <CommentInput comment={comment} setComment={setComment} />
            <PaymentButton handlePayment={handlePayment} />
        </div>
    );
};

export default PaymentForm;
