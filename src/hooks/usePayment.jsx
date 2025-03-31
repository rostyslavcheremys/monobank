export const usePayment = (sum, setSum, accumulated, setAccumulated, comment, setComment, triggerShake, formatNumber) => {
    const handlePayment = () => {
        if (sum === 0) {
            triggerShake();
        } else {
            console.log(`Сума поповнення: ${formatNumber(sum)}${comment === "" ? "" : ", " + `ім'я або коментар: ${comment}`}`);
            setAccumulated(accumulated + sum);
        }

        setSum(0);
        setComment("");
    };

    return { handlePayment };
};
