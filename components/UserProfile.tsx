'use client';

import { useState } from 'react';
import { User, Edit, Save, X, ExternalLink } from 'lucide-react';
import { User as UserType } from '@/lib/types';

interface UserProfileProps {
  variant?: 'founder' | 'mentor';
}

export function UserProfile({ variant = 'founder' }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<Partial<UserType>>({
    name: 'John Doe',
    bio: 'Passionate founder building the next generation of fintech solutions.',
    email: 'john@example.com',
    linkedinProfileUrl: 'https://linkedin.com/in/johndoe',
    twitterProfileUrl: 'https://twitter.com/johndoe',
    websiteUrl: 'https://johndoe.com',
    subscriptionTier: 'pro',
  });

  const handleSave = () => {
    // TODO: Implement save functionality
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // TODO: Reset form to original values
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-h1 text-text-primary">
            {variant === 'founder' ? 'Founder Profile' : 'Mentor Profile'}
          </h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-outline flex items-center"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="btn-primary flex items-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save
              </button>
              <button
                onClick={handleCancel}
                className="btn-secondary flex items-center"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Image and Basic Info */}
          <div className="lg:col-span-1">
            <div className="text-center mb-6">
              <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-16 h-16 text-gray-400" />
              </div>
              {isEditing ? (
                <button className="text-primary hover:text-primary/80 text-sm">
                  Change Photo
                </button>
              ) : null}
            </div>

            {/* Subscription Tier */}
            <div className="card bg-accent/10 border border-accent/20">
              <div className="text-center">
                <h3 className="font-semibold text-accent mb-2">
                  {profile.subscriptionTier?.toUpperCase()} Plan
                </h3>
                <p className="text-sm text-text-secondary mb-4">
                  {profile.subscriptionTier === 'free' && 'Basic features included'}
                  {profile.subscriptionTier === 'pro' && 'Advanced analytics & mentor access'}
                  {profile.subscriptionTier === 'premium' && 'Full access + investor intros'}
                </p>
                <button className="btn-primary w-full text-sm">
                  Upgrade Plan
                </button>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-h2 text-text-primary mb-4">Basic Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.name || ''}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-text-secondary">{profile.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={profile.email || ''}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="input-field"
                    />
                  ) : (
                    <p className="text-text-secondary">{profile.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Bio
              </label>
              {isEditing ? (
                <textarea
                  value={profile.bio || ''}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  rows={4}
                  className="input-field"
                  placeholder="Tell us about yourself and your startup journey..."
                />
              ) : (
                <p className="text-text-secondary">{profile.bio}</p>
              )}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-h2 text-text-primary mb-4">Social Links</h3>
              <div className="space-y-4">
                {[
                  { key: 'linkedinProfileUrl', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/yourprofile' },
                  { key: 'twitterProfileUrl', label: 'Twitter', placeholder: 'https://twitter.com/yourhandle' },
                  { key: 'websiteUrl', label: 'Website', placeholder: 'https://yourwebsite.com' },
                ].map((link) => (
                  <div key={link.key}>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {link.label}
                    </label>
                    {isEditing ? (
                      <input
                        type="url"
                        value={(profile as any)[link.key] || ''}
                        onChange={(e) => setProfile({ ...profile, [link.key]: e.target.value })}
                        className="input-field"
                        placeholder={link.placeholder}
                      />
                    ) : (
                      <div className="flex items-center">
                        <p className="text-text-secondary mr-2">
                          {(profile as any)[link.key] || 'Not provided'}
                        </p>
                        {(profile as any)[link.key] && (
                          <a
                            href={(profile as any)[link.key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:text-primary/80"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
