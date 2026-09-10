import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, User, Mail, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ProfileModal = ({ isOpen, onClose }) => {
  const { user, updateProfile, updatePassword } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profileMsg, setProfileMsg] = useState({ text: '', type: '' });
  const [profileLoading, setProfileLoading] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdMsg, setPwdMsg] = useState({ text: '', type: '' });
  const [pwdLoading, setPwdLoading] = useState(false);

  if (!isOpen) return null;

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileMsg({ text: '', type: '' });
    setProfileLoading(true);

    const res = await updateProfile(name, email);
    if (res.success) {
      setProfileMsg({ text: 'Profile updated successfully!', type: 'success' });
    } else {
      setProfileMsg({ text: res.error || 'Failed to update profile', type: 'error' });
    }
    setProfileLoading(false);
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setPwdMsg({ text: '', type: '' });

    if (newPassword !== confirmPassword) {
      setPwdMsg({ text: 'New passwords do not match', type: 'error' });
      return;
    }
    if (newPassword.length < 8) {
      setPwdMsg({ text: 'New password must be at least 8 characters long', type: 'error' });
      return;
    }

    setPwdLoading(true);
    const res = await updatePassword(currentPassword, newPassword);
    if (res.success) {
      setPwdMsg({ text: 'Password updated successfully!', type: 'success' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPwdMsg({ text: res.error || 'Failed to update password', type: 'error' });
    }
    setPwdLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="glass-card w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-purple-400/40 shadow-2xl relative bg-gradient-to-b from-[#1c0e3a] to-[#0c061a] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-purple-500/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/25 text-white border border-purple-400/40">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Account Settings & Security</h3>
              <p className="text-xs text-purple-200/80">Manage your profile and credentials</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-purple-300 hover:text-white hover:bg-purple-500/20 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section 1: Update Profile */}
        <div className="mt-5 space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Personal Information
          </h4>

          {profileMsg.text && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                profileMsg.type === 'success'
                  ? 'bg-purple-500/25 border border-purple-400/40 text-white font-semibold'
                  : 'bg-rose-500/20 border border-rose-400/40 text-rose-200'
              }`}
            >
              {profileMsg.text}
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-3">
            <div>
              <label className="block text-xs text-purple-200 mb-1 font-medium">Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-purple-300 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#14082c]/90 border border-purple-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-purple-200 mb-1 font-medium">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-purple-300 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#14082c]/90 border border-purple-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={profileLoading}
                className="px-4 py-2 rounded-xl btn-white text-xs font-extrabold cursor-pointer disabled:opacity-50 shadow-md"
              >
                {profileLoading ? 'Saving...' : 'Update Details'}
              </button>
            </div>
          </form>
        </div>

        {/* Section 2: Change Password */}
        <div className="mt-6 pt-5 border-t border-purple-500/20 space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Security & Password
          </h4>

          {pwdMsg.text && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                pwdMsg.type === 'success'
                  ? 'bg-purple-500/25 border border-purple-400/40 text-white font-semibold'
                  : 'bg-rose-500/20 border border-rose-400/40 text-rose-200'
              }`}
            >
              {pwdMsg.text}
            </div>
          )}

          <form onSubmit={handleUpdatePassword} className="space-y-3">
            <div>
              <label className="block text-xs text-purple-200 mb-1 font-medium">Current Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-purple-300 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#14082c]/90 border border-purple-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-purple-200 mb-1 font-medium">New Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-purple-300 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 8 chars"
                    className="w-full bg-[#14082c]/90 border border-purple-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-purple-200 mb-1 font-medium">Confirm New Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-purple-300 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#14082c]/90 border border-purple-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={pwdLoading}
                className="px-4 py-2 rounded-xl btn-primary text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {pwdLoading ? 'Updating...' : 'Change Password'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
