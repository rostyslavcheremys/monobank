import React from 'react';

import './CardInfo.css';

const CardInfo = ({accumulated, formatNumber}) => (
    <div className="card-info">
        <div className="iban-container">
            <span className="iban-label">IBAN </span>
            <span className="iban-value">UA 42 322001 00000 2902 6998 0001 65</span>
        </div>

        <div className="card-item">
            <div className="stats-items">
                <div className="stats-data">
                    <img className="icon" src="https://send.monobank.ua/img/collected.svg" alt="" />

                    <div className="text-container">
                        <div className="data-label">Накопичено</div>
                        <div className="data-value">{formatNumber(accumulated)} ₴</div>
                    </div>
                </div>

                <div className="stats-data">
                    <img className="icon" src="https://send.monobank.ua/img/withdrawn.svg" alt="" />

                    <div className="text-container">
                        <div className="data-label">Знято</div>
                        <div className="data-value">{formatNumber(910326453.31)} ₴</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default CardInfo;

