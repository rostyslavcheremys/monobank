import { useState } from 'react';

import { useSumInput } from './useSumInput.jsx';
import { useShakeEffect } from './useShakeEffect.jsx';

export const usePayment = (accumulated, setAccumulated, formatNumber) => {
    const [comment, setComment] = useState("");
    const [sum, setSum, handleSumChange] = useSumInput(0);
    const [shakeEffect, triggerShake] = useShakeEffect(false);

    const handlePayment = () => {
        if (sum === 0) {
            triggerShake();
        } else {
            console.log(`Сума поповнення: ${formatNumber(sum)}${comment ? ", ім'я або коментар: " + comment : ""}`);
            setAccumulated(accumulated + sum);
        }
        setSum(0);
        setComment("");
    };

    const handleAddASum = (value) => {
        setSum((prev) => Math.min(prev + value, 29999));
    };

    return {
        sum,
        comment,
        setComment,
        shakeEffect,
        handleSumChange,
        handleAddASum,
        handlePayment,
    };
};
