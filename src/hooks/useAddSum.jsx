export const useAddSum = (sum, setSum) => {
    return (value) => {
        setSum(prev => Math.min(prev + value, 29999));
    };
};