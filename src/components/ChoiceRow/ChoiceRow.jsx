import React from "react";

const ChoiceRow = ({handleAddASum, formatNumber}) => (
    <div className="choice-row">
        {[100, 500, 1000].map((value) => (
            <div className="chip-button" key={value} onClick={() => handleAddASum(value)}>
                +{formatNumber(value)} ₴
            </div>
        ))}
    </div>
);

export default ChoiceRow;