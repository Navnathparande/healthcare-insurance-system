import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar2 from './Navbar2';
import './ViewMemberPage.css'; // Import the CSS file
import Footer from './Footer';

function ViewMemberPage() {
  const [familyMembers, setFamilyMembers] = useState([]);
  const [policyData, setPolicyData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPolicyData = JSON.parse(localStorage.getItem('policyData'));
    if (storedPolicyData) {
      setPolicyData(storedPolicyData);
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:8080/family-members');
      setFamilyMembers(response.data);
    } catch (error) {
      console.error('Error fetching family members:', error);
      alert('An error occurred while fetching family members. Please try again later.');
    }
  };

  const handleRemoveMember = async (id) => {
    const userConfirmed = window.confirm('Are you sure you want to remove this family member?');

    if (userConfirmed) {
        try {
            await axios.delete(`http://localhost:8080/delete-members/${id}`);
            setFamilyMembers(familyMembers.filter(member => member.memberId !== id));
            alert('Family member removed successfully.');
        } catch (error) {
            console.error('Error removing family member:', error);
            alert('An error occurred while removing the family member. Please try again later.');
        }
    } else {
        alert('Family member removal cancelled.');
    }
};

  const handleBackButtonClick = () => {
    navigate(-1); // Navigate to the previous page
  };

  const handlePaymentButtonClick = (id) => {
    const selectedMember = familyMembers.find(member => member.memberId === id);
    localStorage.setItem('selectedMember', JSON.stringify(selectedMember));
    localStorage.setItem('policyData', JSON.stringify(policyData)); // Store policy data
    navigate('/Payment'); // Navigate to the payment page
  };

  return (
    <div>
      <Navbar2 />
      <h2 className="title">Family Members</h2>
      <div className="grid-container">
        {familyMembers.map((member) => (
          <div key={member.memberId} className="grid-card">
            <h3>{member.fullName}</h3>
            <br />
            <p><strong>Mobile:</strong> {member.mobileNo}</p>
            <p><strong>Relationship:</strong> {member.relationship}</p>
            <p><strong>Date of Birth:</strong> {member.dateOfBirth}</p>
            <p><strong>Gender:</strong> {member.gender}</p>
            <p><strong>Occupation:</strong> {member.occupation}</p>
            <div className="button-group">
              <button onClick={() => handleRemoveMember(member.memberId)} className="remove-btn">Remove</button>
              <br />
              <br />
              <button onClick={() => handlePaymentButtonClick(member.memberId)} className="payment-btn">Proceed to Payment</button>
            </div>
          </div>
        ))}
      </div>
      <div className="back-button">
        <button onClick={handleBackButtonClick} className="back-btn">Add More Members</button>
      </div>

      <Footer/>
    </div>
  );
}

export default ViewMemberPage;
