import React from 'react';

import './WidgetButton.css';

const WidgetButton = ({href, src, text}) => {
    return (
        <div className="widget-button">
            <a className="button-link" href={href} target="_blank" rel="noopener noreferrer">

                <div className="button-icon">
                    <img src={src} alt=""/>
                    <div className="button-text">{text}</div>
                </div>
            </a>
        </div>
    );
}

export default WidgetButton;