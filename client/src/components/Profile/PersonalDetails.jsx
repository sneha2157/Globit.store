import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../../context/UserProvider';

const PersonalDetails = () => {
  const { userInfo, login } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name);
      setEmail(userInfo.email);
      setMobile(userInfo.mobile || '');
    } 
  }, [userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(mobile)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.put(
        'http://localhost:5000/api/users/profile',
        { name, email, mobile, password },
        config
      );

      login(data);
      setSuccess('Profile Updated Successfully!');
      setError('');
      setPassword('');
      setConfirmPassword('');

    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
      setSuccess('');
    }
  };

  return (
    <div>
        <h4>Personal Details</h4>
        {error && <p style={{color: 'red'}}>{error}</p>}
        {success && <p style={{color: 'green'}}>{success}</p>}
        <form onSubmit={submitHandler} className="order-form-container" style={{maxWidth: '500px'}}>
            <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
                type="text"
                id="name"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
            />
            </div>
            <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
                type="email"
                id="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
            />
            </div>
            <div className="form-group">
            <label htmlFor="mobile">Mobile Number</label>
            <input
                type="text"
                id="mobile"
                className="form-control"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
                autoComplete="tel"
            />
            </div>
            <div className="form-group">
            <label htmlFor="password">New Password</label>
            <input
                type="password"
                id="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
            />
            </div>
            <div className="form-group">
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
                type="password"
                id="confirmPassword"
                className="form-control"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
            />
            </div>
            <button type="submit" className="btn btn-primary submit-btn">Update Profile</button>
        </form>
    </div>
  );
};

export default PersonalDetails;
