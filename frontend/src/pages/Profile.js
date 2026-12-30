import React, { useEffect, useState } from 'react';
import { userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile();
      setProfile(response.data);
      setFormData({
        name: response.data.name,
        phone: response.data.phone || '',
        address: response.data.address || '',
      });
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userAPI.updateProfile(formData);
      setSuccess('Profile updated successfully');
      setEditing(false);
      loadProfile();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  if (loading) return <div className="loading">Loading profile...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!profile) return <div className="error">Profile not found</div>;

  return (
    <div className="container">
      <h1>My Profile</h1>
      {success && <div className="success">{success}</div>}
      <div className="card" style={{ maxWidth: '500px' }}>
        {editing ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={profile.email}
                disabled
                style={{ backgroundColor: '#f5f5f5' }}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="button">
                Save Changes
              </button>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div>
            <div className="form-group">
              <label>Name</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                {profile.name}
              </p>
            </div>
            <div className="form-group">
              <label>Email</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                {profile.email}
              </p>
            </div>
            <div className="form-group">
              <label>Phone</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                {profile.phone || 'Not provided'}
              </p>
            </div>
            <div className="form-group">
              <label>Address</label>
              <p style={{ padding: '0.75rem', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                {profile.address || 'Not provided'}
              </p>
            </div>
            <button className="button" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
