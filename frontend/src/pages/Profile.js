import React, { useState, useEffect } from 'react';
import { userAPI } from '../api/client';
import toast from 'react-hot-toast';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.data);
      setFormData({ name: response.data.name });
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await userAPI.updateProfile(formData);
      setProfile(response.data.user);
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  if (isLoading) {
    return <div className="page-section"><div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>Loading...</div></div>;
  }

  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: '700px' }}>
        <h1>My Profile</h1>

        <div className="grid grid-2 profile-grid">
          <div className="card profile-card">
            <div className="profile-summary">
              <div>
                <p className="text-muted">Name</p>
                <h2>{profile?.name}</h2>
              </div>
              <div>
                <p className="text-muted">Subscription</p>
                <span className="badge">{profile?.subscriptionTier}</span>
              </div>
            </div>

            <div className="profile-summary">
              <div>
                <p className="text-muted">Email</p>
                <p>{profile?.email}</p>
              </div>
              <div>
                <p className="text-muted">Credits</p>
                <h2>{profile?.credits}</h2>
              </div>
            </div>
          </div>

          <div className="card">
            {isEditing ? (
              <form onSubmit={handleUpdate} className="form-grid">
                <label className="form-label">
                  Display name
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                  />
                </label>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                  <button type="button" className="btn btn-outline" onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
              </form>
            ) : (
              <div>
                <p className="text-muted">Profile actions</p>
                <p>Update your display name and keep your account information current.</p>
                <button onClick={() => setIsEditing(true)} className="btn btn-primary" style={{ marginTop: '20px' }}>
                  Edit Profile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
