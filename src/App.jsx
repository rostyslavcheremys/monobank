import React, { useState } from 'react';

import './App.css'

import Header from './components/Header/Header.jsx';
import CardInfo from './components/CardInfo/CardInfo.jsx';
import Footer from './components/Footer/Footer.jsx';
import PaymentForm from './components/PaymentForm/PaymentForm.jsx';

import { useAddSum } from './hooks/useAddSum.jsx';
import { usePayment } from './hooks/usePayment.jsx';
import { useSumInput } from './hooks/useSumInput.jsx';
import { useShakeEffect } from './hooks/useShakeEffect.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.jsx';

import { getShakeEffect } from './utils/getShakeEffect.jsx';
import { getFormattedNumber } from './utils/getFormattedNumber.jsx';

function App() {
    const [comment, setComment] = useState("");
    const [sum, setSum, handleSumChange] = useSumInput(0);
    const [shakeEffect, triggerShake] = useShakeEffect(false);
    const [accumulated, setAccumulated] = useLocalStorage('accumulated', 913124044.71, getFormattedNumber);

    const handleAddASum = useAddSum(sum, setSum);
    const { handlePayment } = usePayment(sum, setSum, accumulated, setAccumulated, comment, setComment, triggerShake, getFormattedNumber)

    return (
        <div className="container">
            <div className="card">
                <div className="card-left">
                    <Header />
                    <CardInfo accumulated={accumulated} formatNumber={getFormattedNumber} />
                </div>

                <div className="card-right">
                    <PaymentForm
                        sum={sum}
                        comment={comment}
                        setComment={setComment}
                        shakeEffect={getShakeEffect(shakeEffect)}
                        formatNumber={getFormattedNumber}
                        handleAddASum={handleAddASum}
                        handleSumChange={handleSumChange}
                        handlePayment={handlePayment}
                    />
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default App;