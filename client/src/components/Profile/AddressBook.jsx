import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../../context/UserProvider';

const AddressBook = () => {
  const { userInfo } = useUser();
  const [addresses, setAddresses] = useState([]);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/users/profile', config);
        setAddresses(data.addresses || []);
      } catch (err) {
        setError('Could not fetch addresses');
      }
    };

    if (userInfo) {
      fetchAddresses();
    }
  }, [userInfo]);

  const addAddressHandler = async (e) => {
    e.preventDefault();
    const postalCodeRegex = /^\d{6}$/;
    if (!postalCodeRegex.test(postalCode)) {
      setError('Please enter a valid 6-digit postal code');
      return;
    }
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const { data } = await axios.post('http://localhost:5000/api/users/addresses', { address, city, postalCode, country }, config);
      setAddresses(data);
      setAddress('');
      setCity('');
      setPostalCode('');
      setCountry('');
    } catch (err) {
      setError('Could not add address');
    }
  };

  const deleteAddressHandler = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
        try {
            const config = {
                headers: {
                Authorization: `Bearer ${userInfo.token}`,
                },
            };
            await axios.delete(`http://localhost:5000/api/users/addresses/${addressId}`, config);
            setAddresses(addresses.filter(addr => addr._id !== addressId));
        } catch (err) {
            setError('Could not delete address');
        }
    }
  };

  return (
    <div>
      <h4>Address Book</h4>
      {error && <p style={{color: 'red'}}>{error}</p>}
      
      <h5>Add New Address</h5>
      <form onSubmit={addAddressHandler} className="order-form-container" style={{maxWidth: '500px', margin: 'auto'}}>
        <div className="form-group">
            <label htmlFor="address">Address</label>
            <input type="text" id="address" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} required />
        </div>
        <div className="form-group">
            <label htmlFor="city">City</label>
            <input type="text" id="city" className="form-control" value={city} onChange={(e) => setCity(e.target.value)} required />
        </div>
        <div className="form-group">
            <label htmlFor="postalCode">Postal Code</label>
            <input type="text" id="postalCode" className="form-control" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
        </div>
        <div className="form-group">
            <label htmlFor="country">Country</label>
            <input type="text" id="country" className="form-control" value={country} onChange={(e) => setCountry(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary">Add Address</button>
      </form>

      <hr />

      <h5>Your Addresses</h5>
      {addresses.length === 0 ? (
        <p>You have no saved addresses.</p>
      ) : (
        <div>
          {addresses.map(addr => (
            <div key={addr._id} className="card my-2 p-2">
              <p>{addr.address}, {addr.city}, {addr.postalCode}, {addr.country}</p>
              <button className="btn btn-danger btn-sm" onClick={() => deleteAddressHandler(addr._id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressBook;
