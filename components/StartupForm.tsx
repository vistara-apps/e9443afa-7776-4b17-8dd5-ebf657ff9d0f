'use client';

import { useState, useEffect } from 'react';
import { Building, Save, Plus, Trash2 } from 'lucide-react';
import { Startup, User } from '@/lib/types';
import { INDUSTRIES, STARTUP_STAGES } from '@/lib/constants';

interface StartupFormProps {
  userId: string;
  onSave?: (startup: Startup) => void;
}

export function StartupForm({ userId, onSave }: StartupFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [startups, setStartups] = useState<Startup[]>([]);
  const [editingStartup, setEditingStartup] = useState<Partial<Startup> | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    loadStartups();
  }, [userId]);

  const loadStartups = async () => {
    try {
      const response = await fetch(`/api/startups?founderId=${userId}`);
      if (response.ok) {
        const data = await response.json();
        setStartups(data.data || []);
      }
    } catch (error) {
      console.error('Error loading startups:', error);
    }
  };

  const handleCreateStartup = () => {
    setEditingStartup({
      founderId: userId,
      name: '',
      description: '',
      industry: '',
      stage: 'idea',
      fundingRaised: 0,
      teamSize: 1,
    });
    setIsCreating(true);
  };

  const handleEditStartup = (startup: Startup) => {
    setEditingStartup({ ...startup });
    setIsCreating(false);
  };

  const handleSaveStartup = async () => {
    if (!editingStartup) return;

    setIsLoading(true);
    try {
      const method = editingStartup.startupId ? 'PUT' : 'POST';
      const url = editingStartup.startupId
        ? `/api/startups?startupId=${editingStartup.startupId}`
        : '/api/startups';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingStartup),
      });

      if (response.ok) {
        const data = await response.json();
        await loadStartups();
        setEditingStartup(null);
        setIsCreating(false);
        onSave?.(data.data);
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error saving startup:', error);
      alert('Failed to save startup');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteStartup = async (startupId: string) => {
    if (!confirm('Are you sure you want to delete this startup?')) return;

    try {
      const response = await fetch(`/api/startups?startupId=${startupId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await loadStartups();
      } else {
        const error = await response.json();
        alert(`Error: ${error.error}`);
      }
    } catch (error) {
      console.error('Error deleting startup:', error);
      alert('Failed to delete startup');
    }
  };

  const handleCancel = () => {
    setEditingStartup(null);
    setIsCreating(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-h1 text-text-primary flex items-center">
          <Building className="w-8 h-8 mr-3 text-primary" />
          Your Startups
        </h1>
        <button
          onClick={handleCreateStartup}
          className="btn-primary flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Startup
        </button>
      </div>

      {/* Startup Form */}
      {editingStartup && (
        <div className="card mb-8">
          <h2 className="text-h2 text-text-primary mb-6">
            {isCreating ? 'Create New Startup' : 'Edit Startup'}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Startup Name *
              </label>
              <input
                type="text"
                value={editingStartup.name || ''}
                onChange={(e) => setEditingStartup({ ...editingStartup, name: e.target.value })}
                className="input-field"
                placeholder="Enter your startup name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Industry *
              </label>
              <select
                value={editingStartup.industry || ''}
                onChange={(e) => setEditingStartup({ ...editingStartup, industry: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Select industry</option>
                {INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Stage *
              </label>
              <select
                value={editingStartup.stage || 'idea'}
                onChange={(e) => setEditingStartup({ ...editingStartup, stage: e.target.value })}
                className="input-field"
                required
              >
                {STARTUP_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage.charAt(0).toUpperCase() + stage.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Team Size
              </label>
              <input
                type="number"
                min="1"
                value={editingStartup.teamSize || 1}
                onChange={(e) => setEditingStartup({ ...editingStartup, teamSize: parseInt(e.target.value) })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Funding Raised ($)
              </label>
              <input
                type="number"
                min="0"
                value={editingStartup.fundingRaised || 0}
                onChange={(e) => setEditingStartup({ ...editingStartup, fundingRaised: parseInt(e.target.value) })}
                className="input-field"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <textarea
              value={editingStartup.description || ''}
              onChange={(e) => setEditingStartup({ ...editingStartup, description: e.target.value })}
              rows={4}
              className="input-field"
              placeholder="Describe your startup, problem, solution, and market opportunity..."
              required
            />
          </div>

          <div className="flex space-x-4 mt-8">
            <button
              onClick={handleSaveStartup}
              disabled={isLoading}
              className="btn-primary flex items-center"
            >
              <Save className="w-4 h-4 mr-2" />
              {isLoading ? 'Saving...' : 'Save Startup'}
            </button>
            <button
              onClick={handleCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Startups List */}
      <div className="space-y-6">
        {startups.length === 0 ? (
          <div className="card text-center py-12">
            <Building className="w-16 h-16 text-text-secondary mx-auto mb-4" />
            <h3 className="text-h2 text-text-primary mb-2">No startups yet</h3>
            <p className="text-body text-text-secondary mb-6">
              Create your first startup profile to get started with investor matching and AI feedback.
            </p>
            <button
              onClick={handleCreateStartup}
              className="btn-primary"
            >
              Create Your First Startup
            </button>
          </div>
        ) : (
          startups.map((startup) => (
            <div key={startup.startupId} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-h2 text-text-primary mb-2">{startup.name}</h3>
                  <p className="text-body text-text-secondary mb-4">{startup.description}</p>

                  <div className="grid md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-text-primary">Industry:</span>
                      <p className="text-text-secondary">{startup.industry}</p>
                    </div>
                    <div>
                      <span className="font-medium text-text-primary">Stage:</span>
                      <p className="text-text-secondary">{startup.stage}</p>
                    </div>
                    <div>
                      <span className="font-medium text-text-primary">Team Size:</span>
                      <p className="text-text-secondary">{startup.teamSize}</p>
                    </div>
                    <div>
                      <span className="font-medium text-text-primary">Funding:</span>
                      <p className="text-text-secondary">
                        ${startup.fundingRaised?.toLocaleString() || 0}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleEditStartup(startup)}
                    className="btn-outline text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteStartup(startup.startupId)}
                    className="btn-secondary text-sm text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

