import React, {useState} from 'react';

import './App.css'
import {FaApple} from 'react-icons/fa';
import {FcGoogle} from 'react-icons/fc';

function App() {
    const [sum, setSum] = useState(0);
    const [comment, setComment] = useState("");
    const [accumulated, setAccumulated] = useState(913124044.71)
    const [shake, setShake] = useState(false);

    const handleAddASum = (value) => {
        setSum((prev) => Math.min(prev + value, 29999));
    };

    const formatNumber = (number) => {
        const formattedNumber = new Intl.NumberFormat('uk-UA').format(number);
        return formattedNumber.replace(',', '.');
    };

    const handleSumChange = (event) => {
        let moneyBlock = event.target;
        let selection = window.getSelection();
        let range = document.createRange();
        let cursorPosition = selection.focusOffset;
        let value = moneyBlock.innerText.replace(/\D/g, '') || '0';

        if (parseInt(value) > 29999) {
            value = '29 999';
        }

        if (value.length > 1 && value.startsWith('0')) {
            value = value.slice(1);
        }
        value = value.replace(/^0+/, '');

        if (value === "" || parseInt(value) === 0) {
            value = value.replace(/(?<=\d)0+(?=\d)/g, '');
            setSum(0);
            value = "0";
        } else {
            setSum(parseInt(value));
        }

        requestAnimationFrame(() => {
            moneyBlock.innerText = value;
            let newCursorPosition = Math.min(cursorPosition, value.length);

            range.setStart(moneyBlock.childNodes[0], newCursorPosition);
            range.collapse(true);
            selection.removeAllRanges();
            selection.addRange(range);
        });
    };

    const handlePayment = () => {
        if (sum === 0) {
            setShake(true);
            setTimeout(() => setShake(false), 500);
        } else {
            console.log(`Сума поповнення: ${sum}${comment === "" ? "" : ", " + `ім'я або коментар: ${comment}`}`);
        }

        setSum(0);
        setComment("");
        setAccumulated(accumulated + sum);
    };

    const textInputColor = sum > 9 ? 'color-black' : 'color-default';
    const subtitleText = sum > 9 ? " " : "Сума повинна бути від 10 ₴ до 29 999 ₴";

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
                                        <div className="stats-data-value">{formatNumber(accumulated)} ₴</div>
                                    </div>
                                </div>

                                <div className="stats-data">
                                    <img className="icon" src="https://send.monobank.ua/img/withdrawn.svg" alt=""/>

                                    <div className="stats-data-text-container">
                                        <div className="stats-data-label">Знято</div>
                                        <div className="stats-data-value">{formatNumber(910326453.31)} ₴</div>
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

                        <div className={`money-input-container ${textInputColor} ${shake ? 'shake' : ''}`}>
                            <div
                                className="money-input-block"
                                contentEditable
                                suppressContentEditableWarning
                                onInput={handleSumChange}
                                dangerouslySetInnerHTML={{__html: `${formatNumber(sum)}`}}
                            />
                            <div className="money-input-trailing">&nbsp;₴</div>
                        </div>


                        <div className={`money-input-subtitle ${shake ? 'shake' : ''}`}>
                            {subtitleText}
                        </div>

                        <div className="choice-row">
                            {[100, 500, 1000].map((value) => (
                                <div key={value} className="chip-button" onClick={() => handleAddASum(value)}>
                                +{formatNumber(value)} ₴
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="payment-comment">
                        <input className="inputF" maxLength="160" autoComplete="off" placeholder=" " value={comment}
                            onChange={(e) => setComment(e.target.value)}/>
                        <label>Ім'я або коментар (необов'язково)</label>
                    </div>

                    <div className="payment-buttons">
                        <div className="mono-pay shown" aria-label="Mono Pay" onClick={() => handlePayment(sum)}>
                            <img src="https://send.monobank.ua/img/mono_pay.svg" alt="Mono Pay" className="logo"/>
                        </div>

                        <div className="google-pay shown" aria-label="Google Pay" onClick={() => handlePayment(sum)}>
                            <FcGoogle className="FAIcons"/>
                            <p>Pay</p>
                        </div>

                        <div className="apple-pay shown" aria-label="Apple Pay" onClick={() => handlePayment(sum)}>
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