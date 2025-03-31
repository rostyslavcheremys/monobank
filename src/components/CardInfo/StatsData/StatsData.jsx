import React from "react";

import './StatsData.css';

const StatsData = ({src, text, data }) => {
    return (
        <div className="stats-data">
            <img className="icon" src={src} alt=""/>

            <div className="text-container">
                <div className="data-label">{text}</div>
                <div className="data-value">{data} ₴</div>
            </div>
        </div>
    );
}

export default StatsData;