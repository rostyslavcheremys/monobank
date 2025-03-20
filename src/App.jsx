import './App.css'

function App() {


    return (
        <div className="container">
            <div className="info">
                <header className="header-container">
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
                </header>
            </div>
        </div>
    );
}

export default App
