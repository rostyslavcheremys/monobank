import React from 'react';

import './App.css'

import Header from './components/Header/Header.jsx';
import CardInfo from './components/CardInfo/CardInfo.jsx';
import Footer from './components/Footer/Footer.jsx';
import PaymentForm from './components/PaymentForm/PaymentForm.jsx';

import { useLocalStorage } from './hooks/useLocalStorage.jsx';

function App() {
    const [accumulated, setAccumulated] = useLocalStorage('accumulated', 913124044.71);

    return (
        <div className="container">
            <div className="card">
                <div className="card-left">
                    <Header/>
                    <CardInfo accumulated={accumulated}/>
                </div>

                <div className="card-right">
                    <PaymentForm accumulated={accumulated} setAccumulated={setAccumulated}/>
                </div>
            </div>

            <Footer/>
        </div>
    );
}

export default App;