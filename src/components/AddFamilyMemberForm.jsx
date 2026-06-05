import React, { useState, useEffect } from 'react';
import './FamilyPolicy.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Navbar2 from './Navbar2';

const AddFamilyMemberForm = ({ onSubmit }) => {
  const [policyData, setPolicyData] = useState({});
  const navigate = useNavigate();

  const handleButtonClick = () => {
    localStorage.setItem('policyData', JSON.stringify(policyData));
    navigate('/ViewMemberPage');
  };

  useEffect(() => {
    const selectedPolicy = JSON.parse(localStorage.getItem('selectedPolicy'));
    if (selectedPolicy) {
      setPolicyData(selectedPolicy);
    } else {
      navigate('/');
    }
  }, [navigate]);

  return (
    <>
      <Navbar2 />
      <div className='family-form-container'>
        {/* Your form fields here */}
        <button type="button" onClick={handleButtonClick} className='family-btn-secondary'>View Added Members</button>
        {/* Your form fields here */}
      </div>
      <div className="policy-details">
        <h2>Policy Details:</h2>
        <table>
          <tbody>
            <tr><td>Policy No:</td><td>{policyData.policyNo}</td></tr>
            <tr><td>Policy Name:</td><td>{policyData.policyName}</td></tr>
            <tr><td>Sum Insured:</td><td>{policyData.sumInsured}</td></tr>
            <tr><td>Premium:</td><td>{policyData.premium}</td></tr>
            <tr><td>Policy Period:</td><td>{policyData.policyPeriod}</td></tr>
            <tr><td>Type:</td><td>{policyData.coverageType?.type}</td></tr>
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  );
};

export default AddFamilyMemberForm;
