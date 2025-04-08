import React from 'react';

import './CardInfo.css';

import StatsData from './StatsData/StatsData.jsx';

import { getFormattedNumber } from '/src/utils/getFormattedNumber.jsx';

const CardInfo = ({accumulated}) => (
    <div className="card-info">
        <div className="iban-container">
            <span className="iban-label">IBAN </span>
            <span className="iban-value">UA 42 322001 00000 2902 6998 0001 65</span>
        </div>

        <div className="card-item">
            <div className="stats-items">
                <StatsData
                    src="https://send.monobank.ua/img/collected.svg"
                    text="Накопичено"
                    data={getFormattedNumber(accumulated)}
                />

                <StatsData
                    src="https://send.monobank.ua/img/withdrawn.svg"
                    text="Знято"
                    data={getFormattedNumber(910326453.31)}
                />
            </div>
        </div>
    </div>
);

export default CardInfo;

