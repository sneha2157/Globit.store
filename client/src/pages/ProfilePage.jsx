import React, { useState } from 'react';
import PersonalDetails from '../components/Profile/PersonalDetails';
import AddressBook from '../components/Profile/AddressBook';
import PaymentMethods from '../components/Profile/PaymentMethods';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('details');

  return (
    <div className="container section">
      <h2 className="section-title">User Profile</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="list-group">
            <button onClick={() => setActiveTab('details')} className={`list-group-item list-group-item-action ${activeTab === 'details' && 'active'}`}>
              Personal Details
            </button>
            <button onClick={() => setActiveTab('addresses')} className={`list-group-item list-group-item-action ${activeTab === 'addresses' && 'active'}`}>
              Address Book
            </button>
            <button onClick={() => setActiveTab('payments')} className={`list-group-item list-group-item-action ${activeTab === 'payments' && 'active'}`}>
              Payment Methods
            </button>
          </div>
        </div>
        <div className="col-md-9">
          {activeTab === 'details' && <PersonalDetails />}
          {activeTab === 'addresses' && <AddressBook />}
          {activeTab === 'payments' && <PaymentMethods />}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;