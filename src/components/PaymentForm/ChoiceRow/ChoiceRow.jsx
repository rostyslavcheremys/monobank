import React from 'react';

import './ChoiceRow.css';

import { getFormattedNumber } from '/src/utils/getFormattedNumber.jsx';

const ChoiceRow = ({handleAddASum}) => (
    <div className="choice-row">
        {[100, 500, 1000].map((value) => (
            <div className="chip-button" key={value} onClick={() => handleAddASum(value)}>
                +{getFormattedNumber(value)} ₴
            </div>
        ))}
    </div>
);

export default ChoiceRow;