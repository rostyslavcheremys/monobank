import { useState } from 'react';

export const useShakeEffect = (initialState) => {
    const [shakeEffect, setShakeEffect] = useState(initialState);

    const triggerShake = () => {
        setShakeEffect(true);
        setTimeout(() => setShakeEffect(false), 500);
    };

    return [shakeEffect, triggerShake];
};