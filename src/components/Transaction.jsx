import React, { useState } from 'react';
import './Transaction.css'; // Import CSS file for styling
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';
import Navbar2 from './Navbar2';

import Scanner from './assets/PhonePayScanner.jpg';

const Transaction = () => {
    const navigation = useNavigate();
    const [activeTab, setActiveTab] = useState('upi-payment'); // State to track active tab

    const policyData = JSON.parse(localStorage.getItem('selectedPolicy')) || {};

    const {
        policyNo,
        policyName,
        sumInsured,
        premium,
        policyPeriod,
        coverageType
    } = policyData;

    const annualPremium = premium * 12;

    const handleBackButtonClick = () => {
        navigation('/Payment') // Navigate to the previous page
    };

    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <>
            <Navbar2 />
            <div className="transaction-container">
                <h2>Transaction Details</h2>
                <hr />
                <div className="policy-details">
                    <h3>Policy Details:</h3>
                    <table className="policy-table">
                        <tbody>
                            <tr>
                                <td>Policy No:</td>
                                <td>{policyNo}</td>
                            </tr>
                            <tr>
                                <td>Policy Name:</td>
                                <td>{policyName}</td>
                            </tr>
                            <tr>
                                <td>Sum Insured:</td>
                                <td>{sumInsured}</td>
                            </tr>
                            <tr>
                                <td>Premium:</td>
                                <td>{premium}</td>
                            </tr>
                            <tr>
                                <td>Annual Premium:</td>
                                <td>{annualPremium}</td>
                            </tr>
                            <tr>
                                <td>Policy Period:</td>
                                <td>{policyPeriod}</td>
                            </tr>
                            <tr>
                                <td>Type:</td>
                                <td>{coverageType?.type}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="container py-5">
                <div className="row mb-4">
                    <div className="col-lg-8 mx-auto text-center">
                        <h1 className="display-6">Payment Options</h1>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <div className="bg-white shadow-sm pt-4 pl-2 pr-2 pb-2">
                                    <ul role="tablist" className="nav bg-light nav-pills rounded nav-fill mb-3">
                                        <li className="nav-item">
                                            <a onClick={() => handleTabChange('upi-payment')} className={`nav-link ${activeTab === 'upi-payment' ? 'active' : ''}`}>
                                                <i className="fas fa-mobile-alt mr-2"></i> UPI Payment
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a onClick={() => handleTabChange('credit-card')} className={`nav-link ${activeTab === 'credit-card' ? 'active' : ''}`}>
                                                <i className="fas fa-credit-card mr-2"></i> Credit Card
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a onClick={() => handleTabChange('paypal')} className={`nav-link ${activeTab === 'paypal' ? 'active' : ''}`}>
                                                <i className="fab fa-paypal mr-2"></i> Paypal
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a onClick={() => handleTabChange('net-banking')} className={`nav-link ${activeTab === 'net-banking' ? 'active' : ''}`}>
                                                <i className="fas fa-university mr-2"></i> Net Banking
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="tab-content">
                                    <div id="upi-payment" className={`tab-pane fade ${activeTab === 'upi-payment' ? 'show active' : ''} pt-3`}>
                                        <form role="form" onSubmit={(e) => e.preventDefault()}>
                                            <div className="form-group">
                                                <label htmlFor="upi-id">
                                                    <h6>UPI ID</h6>
                                                </label>
                                                <input type="text" name="upi-id" placeholder="Enter UPI ID" required className="form-control" />
                                            </div>
                                            <div className="form-group">
                                                <img src={Scanner} alt="UPI Example" className="img-fluid" />
                                            </div>
                                            <div className="card-footer">
                                                <button type="button" className="subscribe btn btn-primary btn-block shadow-sm">
                                                    Confirm Payment
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                    <div id="credit-card" className={`tab-pane fade ${activeTab === 'credit-card' ? 'show active' : ''} pt-3`}>
                                        <form role="form" onSubmit={(e) => e.preventDefault()}>
                                            <div className="form-group">
                                                <label htmlFor="username">
                                                    <h6>Card Owner</h6>
                                                </label>
                                                <input type="text" name="username" placeholder="Card Owner Name" required className="form-control" />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="cardNumber">
                                                    <h6>Card number</h6>
                                                </label>
                                                <div className="input-group">
                                                    <input type="text" name="cardNumber" placeholder="Valid card number" className="form-control" required />
                                                    <div className="input-group-append">
                                                        <span className="input-group-text text-muted">
                                                            <i className="fab fa-cc-visa mx-1"></i>
                                                            <i className="fab fa-cc-mastercard mx-1"></i>
                                                            <i className="fab fa-cc-amex mx-1"></i>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-sm-8">
                                                    <div className="form-group">
                                                        <label>
                                                            <span className="hidden-xs">
                                                                <h6>Expiration Date</h6>
                                                            </span>
                                                        </label>
                                                        <div className="input-group">
                                                            <input type="number" placeholder="MM" name="" className="form-control" required />
                                                            <input type="number" placeholder="YY" name="" className="form-control" required />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-sm-4">
                                                    <div className="form-group mb-4">
                                                        <label data-toggle="tooltip" title="Three digit CV code on the back of your card">
                                                            <h6>CVV <i className="fa fa-question-circle d-inline"></i></h6>
                                                        </label>
                                                        <input type="text" required className="form-control" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="card-footer">
                                                <button type="button" className="subscribe btn btn-primary btn-block shadow-sm">
                                                    Confirm Payment
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                    <div id="paypal" className={`tab-pane fade ${activeTab === 'paypal' ? 'show active' : ''} pt-3`}>
                                        <h6 className="pb-2">Select your paypal account type</h6>
                                        <div className="form-group">
                                            <label className="radio-inline">
                                                <input type="radio" name="optradio" defaultChecked /> Domestic
                                            </label>
                                            <label className="radio-inline ml-5">
                                                <input type="radio" name="optradio" /> International
                                            </label>
                                        </div>
                                        <p>
                                            <button type="button" className="btn btn-primary">
                                                <i className="fab fa-paypal mr-2"></i> Log into my Paypal
                                            </button>
                                        </p>
                                        <p className="text-muted">
                                            Note: After clicking on the button, you will be directed to a secure gateway for payment. After completing the payment process, you will be redirected back to the website to view details of your order.
                                        </p>
                                    </div>
                                    <div id="net-banking" className={`tab-pane fade ${activeTab === 'net-banking' ? 'show active' : ''} pt-3`}>
                                        <div className="form-group">
                                            <label htmlFor="Select Your Bank">
                                                <h6>Select your Bank</h6>
                                            </label>
                                            <select className="form-control" id="ccmonth">
                                                <option value="" selected disabled>--Please select your Bank--</option>
                                                <option>Bank 1</option>
                                                <option>Bank 2</option>
                                                <option>Bank 3</option>
                                                <option>Bank 4</option>
                                                <option>Bank 5</option>
                                                <option>Bank 6</option>
                                                <option>Bank 7</option>
                                                <option>Bank 8</option>
                                                <option>Bank 9</option>
                                                <option>Bank 10</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="Select Your Bank">
                                                <h6>Enter your bank account number</h6>
                                            </label>
                                            <input type="text" className="form-control" required />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="Select Your Bank">
                                                <h6>Enter Your transaction password</h6>
                                            </label>
                                            <input type="password" className="form-control" required />
                                        </div>
                                        <div className="card-footer">
                                            <button type="button" className="subscribe btn btn-primary btn-block shadow-sm">
                                                Confirm Payment
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button onClick={handleBackButtonClick} className="back-btn">Go To Previous Page</button>
            <Footer />
        </>
    );
};

export default Transaction;
