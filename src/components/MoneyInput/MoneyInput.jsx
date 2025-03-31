import React from 'react';

import './MoneyInput.css';

export default function MoneyInput({ sum, handleSumChange, shakeEffect }) {
    const textInputColor = sum > 9 ? 'color-black' : 'color-default';

    return(
        <div>
            <div className="title-item">
                Сума поповнення
                <img className="money-emoji" src="https://send.monobank.ua/img/money.png" alt=""/>
            </div>

            <div className={`money-container ${textInputColor} ${shakeEffect}`}>
                <div
                    className="money-block"
                    contentEditable
                    suppressContentEditableWarning
                    onInput={handleSumChange}
                >
                    {sum}
                </div>

                <div className="money-trailing">&nbsp;₴</div>
            </div>

            <div className={`money-subtitle ${shakeEffect ? 'shakeEffect' : ''}`}>
                {sum > 9 ? " " : "Сума повинна бути від 10 ₴ до 29 999 ₴"}
            </div>
        </div>
    );
}


