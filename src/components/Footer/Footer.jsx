import React from  'react';

import './Footer.css';

import WidgetButton from './WidgetButton/WidgetButton.jsx';

const Footer = () => (
    <footer className="footer-container">
        <div className="mobile-logo">
            <img src="https://send.monobank.ua/img/logo_short.svg" alt="monobank"/>
        </div>

        <div className="footer-copyright">
            АТ «УНІВЕРСАЛ БАНК» Ліцензія НБУ №92 від<br/>20.01.1994, у держреєстрі банків №226
        </div>

        <div className="footer-buttons">
            <WidgetButton
                href="https://send.monobank.ua/owner.html?sendId=2AwsVyDJ6Q"
                src="https://send.monobank.ua/img/cup.svg"
                text="Провести розіграш"
            />

            <WidgetButton
                href="https://send.monobank.ua/widget/builder.html?longJarId=3S5mxcpDkBY9VwLRxFJVerUSBv6756VB&sendId=2AwsVyDJ6Q"
                src="https://send.monobank.ua/img/gamepad.svg"
                text="Віджет для стрімів"
            />
        </div>
    </footer>
);

export default Footer;

