import React, {useState} from 'react';

import './App.css'
import { FaApple } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

function App() {

    return (
        <div className="container">
            <div className="card">
                <div className="card-left">
                    <img className="monobank-logo" src="https://send.monobank.ua/img/logo_short.svg"
                         alt="monobank"/>

                    <div className="avatar-container">
                        <img className="avatar" src="/avatar.png" alt="monobank"/>
                    </div>

                    <div className="field-span">
                            <span>
                                <img className="verified-owner-checkmark"
                                     src="https://send.monobank.ua/img/verification.svg"
                                     title="Підтверджений волонтер"
                                     alt=""/>
                                Благодійний фонд
                            </span>
                    </div>

                    <div className="field-name">
                        <h1>Благодійний фонд Сергія Притули</h1>
                    </div>

                    <div className="field-card-info">
                        <div className="iban-container">
                            <span className="iban-label">IBAN </span>
                            <span className="iban-value">UA 42 322001 00000 2902 6998 0001 65</span>
                        </div>

                        <div className="card-info">
                            <div className="jar-stats">
                                <div className="stats-data">
                                    <img className="icon" src="https://send.monobank.ua/img/collected.svg" alt=""/>

                                    <div className="stats-data-text-container">
                                        <div className="stats-data-label">Накопичено</div>
                                        <div className="stats-data-value">910 454 693.20 ₴</div>
                                    </div>
                                </div>

                                <div className="stats-data">
                                    <img className="icon" src="https://send.monobank.ua/img/withdrawn.svg" alt=""/>

                                    <div className="stats-data-text-container">
                                        <div className="stats-data-label">Знято</div>
                                        <div className="stats-data-value">910 326 453.31 ₴</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card-right">
                    <div className="gradient-container">
                        <div className="field-title">
                            Сума поповнення
                            <img className="money-emoji" src="https://send.monobank.ua/img/money.png" alt=""/>
                        </div>

                        <div className="money-input-container">
                            <div className="money-input-block incorrect">
                                <div className="money-input-contenteditable" contentEditable="true" inputMode="decimal"
                                     spellCheck="false">0
                                </div>
                                <div className="money-input-trailing">₴</div>
                            </div>
                        </div>

                        <div className="money-input-subtitle">
                            Сума повинна бути від 10&nbsp;₴ до 29&nbsp;999&nbsp;₴
                        </div>

                        <div className="choice-row">
                            <div tabIndex="0" className="chip-button">
                                <div className="main-label">+100&nbsp;₴</div>
                            </div>

                            <div tabIndex="0" className="chip-button">
                                <div className="main-label">+500&nbsp;₴</div>
                            </div>

                            <div tabIndex="0" className="chip-button">
                                <div className="main-label">+1&nbsp;000&nbsp;₴</div>
                            </div>
                        </div>
                    </div>

                    <div className="payment-comment">
                        <input id="comment" className="inputF" maxLength="160" autoComplete="off" placeholder=" "/>
                        <label htmlFor="comment">Ім'я або коментар (необов'язково)</label>
                    </div>

                    <div className="payment-buttons">
                        <div className="mono-pay shown" aria-label="Mono Pay">
                            <img src="https://send.monobank.ua/img/mono_pay.svg" alt="Mono Pay" className="logo"/>
                        </div>

                        <div className="google-pay shown" aria-label="Google Pay">
                            <FcGoogle className="FAIcons"/>
                            <p>Pay</p>
                        </div>

                        <div className="apple-pay shown" aria-label="Apple Pay">
                            <FaApple className="FAIcons" color="#fff"/>
                            <p>Pay</p>
                        </div>
                    </div>
                </div>
            </div>

            <footer className="footer-container">
                <div className="footer-copyright">
                    АТ «УНІВЕРСАЛ БАНК» Ліцензія НБУ №92 від<br/>20.01.1994, у держреєстрі банків №226
                </div>

                <div className="footer-buttons">
                    <div className="widget-button" tabIndex="0">
                        <div className="widget-button-icon">
                            <img src="https://send.monobank.ua/img/cup.svg" alt=""/>
                            <div className="widget-button-icon-text">Провести розіграш</div>
                        </div>
                    </div>

                    <div className="widget-button" tabIndex="0">
                        <div className="widget-button-icon">
                            <img src="https://send.monobank.ua/img/gamepad.svg" alt=""/>
                            <div className="widget-button-icon-text">Віджет для стрімів</div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;