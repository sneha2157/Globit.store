import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useUser } from '../context/UserProvider';

const ShippingPage = () => {
  const navigate = useNavigate();
  const { userInfo } = useUser();

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);

  // New address form states
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [pincode, setPincode] = useState('');
  const [flatHouseBuilding, setFlatHouseBuilding] = useState('');
  const [areaStreetVillage, setAreaStreetVillage] = useState('');
  const [landmark, setLandmark] = useState('');
  const [townCity, setTownCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('India'); // Default to India
  const [isDefault, setIsDefault] = useState(false);
  const [deliveryInstructions, setDeliveryInstructions] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
      return;
    }

    const fetchAddresses = async () => {
      setLoading(true);
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/users/profile', config);
        setSavedAddresses(data.addresses || []);
        const defaultAddr = data.addresses.find(addr => addr.isDefault);
        if (defaultAddr) {
          setSelectedAddressId(defaultAddr._id);
        }
      } catch (err) {
        setError('Failed to fetch addresses.');
      } finally {
        setLoading(false);
      }
    };

    fetchAddresses();
  }, [userInfo, navigate]);

  const validateForm = () => {
    setError('');
    const mobileRegex = /^\d{10}$/;
    const pincodeRegex = /^\d{6}$/;

    if (!fullName || !mobileNumber || !pincode || !flatHouseBuilding || !areaStreetVillage || !townCity || !state || !country) {
      setError('Please fill in all required fields.');
      return false;
    }
    if (!mobileRegex.test(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number.');
      return false;
    }
    if (!pincodeRegex.test(pincode)) {
      setError('Please enter a valid 6-digit pincode.');
      return false;
    }
    return true;
  };

  const handleAddOrUpdateAddress = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const newAddress = {
        fullName,
        mobileNumber,
        pincode,
        flatHouseBuilding,
        areaStreetVillage,
        landmark,
        townCity,
        state,
        country,
        isDefault,
        deliveryInstructions,
      };
      const { data } = await axios.post('/api/users/addresses', newAddress, config);
      setSavedAddresses(data);
      setShowNewAddressForm(false);
      // Select the newly added address
      const addedAddress = data.find(addr => 
        addr.fullName === fullName && 
        addr.mobileNumber === mobileNumber && 
        addr.pincode === pincode
      );
      if (addedAddress) {
        setSelectedAddressId(addedAddress._id);
      }
      setError('');
      // Clear form fields
      setFullName('');
      setMobileNumber('');
      setPincode('');
      setFlatHouseBuilding('');
      setAreaStreetVillage('');
      setLandmark('');
      setTownCity('');
      setState('');
      setCountry('India');
      setIsDefault(false);
      setDeliveryInstructions('');

    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (!selectedAddressId) {
      setError('Please select an address or add a new one.');
      return;
    }
    const selectedAddr = savedAddresses.find(addr => addr._id === selectedAddressId);
    if (selectedAddr) {
      localStorage.setItem('shippingAddress', JSON.stringify(selectedAddr));
      navigate('/paymentmethod');
    } else {
      setError('Selected address not found.');
    }
  };

  return (
    <div className="container section">
      <h2 className="section-title">Shipping Address</h2>
      {loading && <div>Loading...</div>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!showNewAddressForm && (
        <>
          <h3>Your Saved Addresses</h3>
          {savedAddresses.length === 0 ? (
            <p>No saved addresses. Please add a new one.</p>
          ) : (
            <div className="address-selection-list">
              {savedAddresses.map((addr) => (
                <div key={addr._id} className="form-check my-2 p-2 border rounded">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shippingAddress"
                    id={`address-${addr._id}`}
                    value={addr._id}
                    checked={selectedAddressId === addr._id}
                    onChange={(e) => setSelectedAddressId(e.target.value)}
                  />
                  <label className="form-check-label" htmlFor={`address-${addr._id}`}>
                    <strong>{addr.fullName}</strong>, {addr.flatHouseBuilding}, {addr.areaStreetVillage}, {addr.landmark && `${addr.landmark}, `}{addr.townCity}, {addr.state} - {addr.pincode}, {addr.country} (Mobile: {addr.mobileNumber})
                    {addr.isDefault && <span className="badge bg-info ms-2">Default</span>}
                  </label>
                </div>
              ))}
            </div>
          )}
          <button className="btn btn-secondary mt-3" onClick={() => setShowNewAddressForm(true)}>
            Add New Address
          </button>
          {savedAddresses.length > 0 && (
            <button className="btn btn-primary mt-3 ms-2" onClick={handleContinue}>
              Continue
            </button>
          )}
        </>
      )}

      {showNewAddressForm && (
        <div className="new-address-form mt-4">
          <h3>Enter a New Delivery Address</h3>
          <form onSubmit={handleAddOrUpdateAddress}>
            <div className="form-group">
              <label htmlFor="fullName">Full name (First and Last name)</label>
              <input type="text" id="fullName" className="form-control" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="mobileNumber">Mobile number</label>
              <input type="text" id="mobileNumber" className="form-control" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="pincode">Pincode</label>
              <input type="text" id="pincode" className="form-control" value={pincode} onChange={(e) => setPincode(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="flatHouseBuilding">Flat, House no., Building, Company, Apartment</label>
              <input type="text" id="flatHouseBuilding" className="form-control" value={flatHouseBuilding} onChange={(e) => setFlatHouseBuilding(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="areaStreetVillage">Area, Street, Sector, Village</label>
              <input type="text" id="areaStreetVillage" className="form-control" value={areaStreetVillage} onChange={(e) => setAreaStreetVillage(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="landmark">Landmark (Optional)</label>
              <input type="text" id="landmark" className="form-control" value={landmark} onChange={(e) => setLandmark(e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="townCity">Town/City</label>
              <input type="text" id="townCity" className="form-control" value={townCity} onChange={(e) => setTownCity(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="state">State</label>
              <input type="text" id="state" className="form-control" value={state} onChange={(e) => setState(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="country">Country/Region</label>
              <input type="text" id="country" className="form-control" value={country} onChange={(e) => setCountry(e.target.value)} required readOnly />
            </div>
            <div className="form-check mt-2">
              <input type="checkbox" className="form-check-input" id="isDefault" checked={isDefault} onChange={(e) => setIsDefault(e.target.checked)} />
              <label className="form-check-label" htmlFor="isDefault">Make this my default address</label>
            </div>
            <div className="form-group mt-2">
              <label htmlFor="deliveryInstructions">Delivery instructions (optional)</label>
              <textarea id="deliveryInstructions" className="form-control" rows="3" value={deliveryInstructions} onChange={(e) => setDeliveryInstructions(e.target.value)}></textarea>
            </div>
            <button type="submit" className="btn btn-primary mt-3">Use this address</button>
            <button type="button" className="btn btn-secondary mt-3 ms-2" onClick={() => setShowNewAddressForm(false)}>Cancel</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ShippingPage;