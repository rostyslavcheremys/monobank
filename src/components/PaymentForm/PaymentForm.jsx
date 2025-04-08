import './PaymentForm.css';

import ChoiceRow from './ChoiceRow/ChoiceRow.jsx';
import MoneyInput from './MoneyInput/MoneyInput.jsx';
import CommentInput from './CommentInput/CommentInput.jsx';
import PaymentButton from './PaymentButton/PaymentButton.jsx';

import { usePayment } from '../../hooks/usePayment.jsx';
import { getShakeEffect } from '../../utils/getShakeEffect.jsx';

const PaymentForm = ({ accumulated, setAccumulated }) => {
    const { sum, comment, setComment, shakeEffect, handleSumChange, handleAddASum, handlePayment } =
        usePayment(accumulated, setAccumulated);

    return (
        <div className="form-container">
            <div className="gradient-container">
                <MoneyInput sum={sum} handleSumChange={handleSumChange} shakeEffect={getShakeEffect(shakeEffect)}/>
                <ChoiceRow handleAddASum={handleAddASum} />
            </div>

            <CommentInput comment={comment} setComment={setComment} />
            <PaymentButton handlePayment={handlePayment} />
        </div>
    );
};

export default PaymentForm;
