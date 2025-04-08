import { useState, useEffect } from 'react';

import { getFormattedNumber } from '/src/utils/getFormattedNumber.jsx';

export const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        const storedValue = localStorage.getItem(key);
        return storedValue ? Number(storedValue) : initialValue;
    });

    useEffect(() => {
        if (!isNaN(value)) {
            localStorage.setItem(key, value.toString());
            console.log(`Збережено в localStorage: ${getFormattedNumber(value)}`);
        }
    }, [value, key]);

    return [value, setValue];
};
