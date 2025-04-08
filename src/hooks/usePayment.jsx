import { useState } from 'react';

import { useSumInput } from './useSumInput.jsx';
import { useShakeEffect } from './useShakeEffect.jsx';

import { getFormattedNumber } from '/src/utils/getFormattedNumber.jsx';

export const usePayment = (accumulated, setAccumulated) => {
    const [comment, setComment] = useState("");
    const [sum, setSum, handleSumChange] = useSumInput(0);
    const [shakeEffect, triggerShake] = useShakeEffect(false);

    const handlePayment = () => {
        if (sum === 0) {
            triggerShake();
        } else {
            console.log(`Сума поповнення: ${getFormattedNumber(sum)}${comment ? ", ім'я або коментар: " + comment : ""}`);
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
