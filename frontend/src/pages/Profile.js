import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/index';
import { userAPI } from '../api/client';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', profileImage: '' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfile(response.data);
      setFormData({ name: response.data.name, profileImage: response.data.profileImage });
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
    return <div style={{ textAlign: 'center', padding: '60px 20px' }}>Loading...</div>;
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', padding: '40px 20px' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '40px' }}>My Profile</h1>

        <div className="card">
          {isEditing ? (
            <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'var(--dark-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="btn btn-outline"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Name</p>
                <p style={{ fontSize: '18px', fontWeight: '600', marginTop: '5px' }}>{profile?.name}</p>
              </div>

              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Email</p>
                <p style={{ fontSize: '18px', fontWeight: '600', marginTop: '5px' }}>{profile?.email}</p>
              </div>

              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Credits</p>
                <p style={{ fontSize: '18px', fontWeight: '600', marginTop: '5px' }}>{profile?.credits}</p>
              </div>

              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Subscription</p>
                <p style={{ fontSize: '18px', fontWeight: '600', marginTop: '5px', textTransform: 'capitalize' }}>
                  {profile?.subscriptionTier}
                </p>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
