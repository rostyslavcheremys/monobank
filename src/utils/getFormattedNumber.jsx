
export const getFormattedNumber = (number) => {
    return new Intl.NumberFormat('uk-UA').format(number).replace(',', '.');
};