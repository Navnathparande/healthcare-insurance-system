import React, { useRef, useState } from 'react';
import './Payment.css'; // Import CSS file for styling
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';
import Navbar2 from './Navbar2';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Payment = () => {
    const navigate = useNavigate();
    const page1Ref = useRef(null);
    const page2Ref = useRef(null);

    const individualFormData = JSON.parse(localStorage.getItem('individualFormData')) || null;
    const familyMemberData = JSON.parse(localStorage.getItem('selectedMember')) || null;
    const policyData = JSON.parse(localStorage.getItem('selectedPolicy')) || {};

    const {
        fullName: individualFullName,
        mobileNo: individualMobileNo,
        dateOfBirth: individualDateOfBirth,
        gender: individualGender,
        occupation: individualOccupation
    } = individualFormData || {};

    const {
        fullName: familyFullName,
        mobileNo: familyMobileNo,
        dateOfBirth: familyDateOfBirth,
        gender: familyGender,
        occupation: familyOccupation,
        relationship: familyRelationship 
    } = familyMemberData || {};

    const {
        policyNo,
        policyName,
        sumInsured,
        premium,
        policyPeriod,
        coverageType
    } = policyData;

    const annualPremium = premium * 12;

    const handleViewMorePolicies = () => {
        navigate('/Lander');
    };

    const handleBackButtonClick = () => {
        navigate(-1); // Navigate to the previous page
    };

    // State to control the visibility of family details section
    const [showFamilyDetails, setShowFamilyDetails] = useState(true);

    // Function to toggle the visibility of family details section
    const handleRemoveFamilyDetails = () => {
        setShowFamilyDetails(false);
    };

    const handlePaymentClick = () => {
        const paymentDetails = {
            policyNo,
            policyName,
            sumInsured,
            premium,
            annualPremium,
            policyPeriod,
            coverageType,
            individualFormData,
            familyMemberData
        };
        localStorage.setItem('paymentDetails', JSON.stringify(paymentDetails));
        navigate('/Transaction');
    };

    const generateInvoice = async () => {
        const page1 = page1Ref.current;
        const page2 = page2Ref.current;
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const canvas1 = await html2canvas(page1);
        const imgData1 = canvas1.toDataURL('image/png');
        const imgWidth = 210; // PDF width (A4)
        const imgHeight1 = (canvas1.height * imgWidth) / canvas1.width;
        
        pdf.addImage(imgData1, 'PNG', 0, 0, imgWidth, imgHeight1);

        const canvas2 = await html2canvas(page2);
        const imgData2 = canvas2.toDataURL('image/png');
        const imgHeight2 = (canvas2.height * imgWidth) / canvas2.width;

        pdf.addPage();
        pdf.addImage(imgData2, 'PNG', 0, 0, imgWidth, imgHeight2);

        pdf.save('invoice.pdf');
    };

    return (
        <>
            <Navbar2 />
            <div className="payment-container">
                <div ref={page1Ref}>
                    <h2>Payment Details</h2>
                    <hr />
                    {individualFormData && (
                        <div className="individual-details">
                            <h3>Individual Details:</h3>
                            <table className="details-table">
                                <tbody>
                                    <tr>
                                        <td><strong>Full Name:</strong></td>
                                        <td>{individualFullName}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Mobile Number:</strong></td>
                                        <td>{individualMobileNo}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Date of Birth:</strong></td>
                                        <td>{individualDateOfBirth}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Gender:</strong></td>
                                        <td>{individualGender}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Occupation:</strong></td>
                                        <td>{individualOccupation}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                    {showFamilyDetails && familyMemberData && (
                        <div className="family-details">
                            <h3>Family Member Details:</h3>
                            <table className="details-table">
                                <tbody>
                                    <tr>
                                        <td><strong>Full Name:</strong></td>
                                        <td>{familyFullName}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Mobile Number:</strong></td>
                                        <td>{familyMobileNo}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Date of Birth:</strong></td>
                                        <td>{familyDateOfBirth}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Gender:</strong></td>
                                        <td>{familyGender}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Occupation:</strong></td>
                                        <td>{familyOccupation}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Relationship:</strong></td>
                                        <td>{familyRelationship}</td>
                                    </tr>
                                </tbody>
                            </table>
                            <br />
                            <button onClick={handleRemoveFamilyDetails} className="remove-family-btn">Remove Family Details</button>
                        </div>
                    )}
                </div>
                <hr />
                <div ref={page2Ref}>
                    <div className="policy-details">
                        <h3>Policy Details:</h3>
                        <table className="policy-table">
                            <tbody>
                                <tr>
                                    <td><strong>Policy No:</strong></td>
                                    <td>{policyNo}</td>
                                </tr>
                                <tr>
                                    <td><strong>Policy Name:</strong></td>
                                    <td>{policyName}</td>
                                </tr>
                                <tr>
                                    <td><strong>Sum Insured:</strong></td>
                                    <td>{sumInsured}</td>
                                </tr>
                                <tr>
                                    <td><strong>Premium:</strong></td>
                                    <td>{premium}</td>
                                </tr>
                                <tr>
                                    <td><strong>Annual Premium:</strong></td>
                                    <td>{annualPremium}</td>
                                </tr>
                                <tr>
                                    <td><strong>Policy Period:</strong></td>
                                    <td>{policyPeriod}</td>
                                </tr>
                                <tr>
                                    <td><strong>Type:</strong></td>
                                    <td>{coverageType?.type}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div className="buttons-container">
                <button className="payment-button" onClick={handlePaymentClick}>Payment</button>
                <button className="logout-button" onClick={handleViewMorePolicies}>View more policy</button>
                <button onClick={handleBackButtonClick} className="back-btn">Go Back</button>
                <button onClick={generateInvoice} className="invoice-btn">Generate Invoice</button>
            </div>
            <Footer />
        </>
    );
};

export default Payment;
