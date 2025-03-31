import React from  'react';

import './Footer.css';

const Footer = () => (
    <footer className="footer-container">
        <div className="footer-copyright">
            АТ «УНІВЕРСАЛ БАНК» Ліцензія НБУ №92 від<br/>20.01.1994, у держреєстрі банків №226
        </div>

        <div className="footer-buttons">
            <div className="widget-button">
                <a href="https://send.monobank.ua/owner.html?sendId=2AwsVyDJ6Q"
                   className="widget-button-link" target="_blank" rel="noopener noreferrer">

                    <div className="widget-button-icon">
                        <img src="https://send.monobank.ua/img/cup.svg" alt="" />
                        <div className="widget-button-text">Провести розіграш</div>
                    </div>
                </a>
            </div>

            <div className="widget-button">
                <a href="https://send.monobank.ua/widget/builder.html?longJarId=3S5mxcpDkBY9VwLRxFJVerUSBv6756VB&sendId=2AwsVyDJ6Q"
                   className="widget-button-link" target="_blank" rel="noopener noreferrer">

                    <div className="widget-button-icon">
                        <img src="https://send.monobank.ua/img/gamepad.svg" alt="" />
                        <div className="widget-button-text">Віджет для стрімів</div>
                    </div>
                </a>
            </div>
        </div>
    </footer>
);

export default Footer;

