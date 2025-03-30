import React from 'react';

const CardInfo = ({accumulated, formatNumber}) => (
    <div className="field-card-info">
        <div className="iban-container">
            <span className="iban-label">IBAN </span>
            <span className="iban-value">UA 42 322001 00000 2902 6998 0001 65</span>
        </div>

        <div className="card-info">
            <div className="jar-stats">
                <div className="stats-data">
                    <img className="icon" src="https://send.monobank.ua/img/collected.svg" alt="" />

                    <div className="stats-data-text-container">
                        <div className="stats-data-label">Накопичено</div>
                        <div className="stats-data-value">{formatNumber(accumulated)} ₴</div>
                    </div>
                </div>

                <div className="stats-data">
                    <img className="icon" src="https://send.monobank.ua/img/withdrawn.svg" alt="" />

                    <div className="stats-data-text-container">
                        <div className="stats-data-label">Знято</div>
                        <div className="stats-data-value">{formatNumber(910326453.31)} ₴</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default CardInfo;

