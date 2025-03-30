import React from "react";

export default function MoneyInput({ sum, handleSumChange, shakeEffect }) {
    const textInputColor = sum > 9 ? 'color-black' : 'color-default';

    return(
        <div className={`money-input-container ${textInputColor} ${shakeEffect}`}>
            <div
                className="money-input-block"
                contentEditable
                suppressContentEditableWarning
                onInput={handleSumChange}
            >
                {sum}
            </div>

            <div className="money-input-trailing">&nbsp;₴</div>
        </div>
    );
}


