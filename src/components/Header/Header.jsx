import React from 'react';

import './Header.css';

const Header = () => (
    <div>
        <img className="monobank-logo" src="https://send.monobank.ua/img/logo_short.svg" alt="monobank" />

        <div className="avatar-container">
            <img className="avatar" src="/avatar.png" alt="monobank" />
        </div>

        <div className="span-item">
            <span>
                <img className="verified-checkmark" src="https://send.monobank.ua/img/verification.svg" title="Підтверджений волонтер" alt="" />
                Благодійний фонд
            </span>
        </div>

        <div className="name-item">
            <h1>Благодійний фонд Сергія Притули</h1>
        </div>
    </div>
);

export default Header;
