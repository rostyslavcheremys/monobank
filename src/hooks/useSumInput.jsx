import {useState} from "react";

export const useSumInput = (initialValue) => {
    const [sum, setSum] = useState(initialValue);

    const handleSumChange = (event) => {
        let moneyBlock = event.target;
        let selection = window.getSelection();
        let range = document.createRange();
        let cursorPosition = selection.focusOffset;
        let value = moneyBlock.innerText.replace(/\D/g, '') || '0';

        if (parseInt(value) > 29999) {
            value = '29999';
        }

        if (value.length > 1 && value.startsWith('0')) {
            value = value.slice(1);
        }

        value = value.replace(/^0+/, '');

        if (value === "" || parseInt(value) === 0) {
            value = value.replace(/(?<=\d)0+(?=\d)/g, '');
            setSum(0);
            value = "0";
        } else {
            setSum(parseInt(value));
        }

        requestAnimationFrame(() => {
            moneyBlock.innerText = value;
            let newCursorPosition = Math.min(cursorPosition, value.length);

            range.setStart(moneyBlock.childNodes[0], newCursorPosition);
            range.collapse(true);
            selection.removeAllRanges();
            selection.addRange(range);
        });
    };

    return [sum, setSum, handleSumChange]
}