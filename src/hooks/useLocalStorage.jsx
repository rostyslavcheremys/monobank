import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue, formatNumber) => {
    const [value, setValue] = useState(() => {
        const storedValue = localStorage.getItem(key);
        return storedValue ? Number(storedValue) : initialValue;
    });

    useEffect(() => {
        if (!isNaN(value)) {
            localStorage.setItem(key, value.toString());
            console.log(`Збережено в localStorage: ${formatNumber(value)}`);
        }
    }, [value, key, formatNumber]);

    return [value, setValue];
};
