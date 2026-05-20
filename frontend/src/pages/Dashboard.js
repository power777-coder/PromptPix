import React, { useState, useEffect, useMemo } from 'react';
import { useGenerationStore, useAuthStore } from '../store/index';
import { FiDownload, FiTrash2, FiCopy, FiSearch, FiStar, FiFilter } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, refreshUser } = useAuthStore();
  const { generations, createGeneration, deleteGeneration, fetchGenerations, isLoading } = useGenerationStore();
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('hugging-face');
  const [resolution, setResolution] = useState('1024x1024');
  const [style, setStyle] = useState('realistic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const promptTemplates = [
    'Vintage movie poster with neon lights',
    'Futuristic city skyline at dusk',
    'Cute fantasy creature in a forest',
    'Minimalist product mockup with soft shadows'
  ];

  useEffect(() => {
    fetchGenerations();
  }, [fetchGenerations]);

  useEffect(() => {
    const hasProcessingGeneration = generations.some((generation) => generation?.status === 'processing');
    if (!hasProcessingGeneration) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      fetchGenerations();
      refreshUser();
    }, 5000);

    return () => clearInterval(intervalId);
  }, [fetchGenerations, generations, refreshUser]);

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    if (user?.credits <= 0) {
      toast.error('You need more credits to generate an image');
      return;
    }

    setIsGenerating(true);
    try {
      await createGeneration(prompt, model, resolution, style);
      await refreshUser();
      toast.success('Generation started! This may take a few moments...');
      setPrompt('');
      setSelectedTemplate('');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to generate image');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this generation?')) {
      try {
        await deleteGeneration(id);
        await refreshUser();
        toast.success('Generation deleted');
      } catch (error) {
        toast.error('Failed to delete generation');
      }
    }
  };

  const handleCopyPrompt = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Prompt copied to clipboard');
    } catch (error) {
      toast.error('Unable to copy prompt');
    }
  };

  const filteredGenerations = useMemo(() => {
    return generations
      .filter((generation) => generation && generation._id)
      .filter((generation) => {
        if (statusFilter === 'all') return true;
        return generation.status === statusFilter;
      })
      .filter((generation) => {
        if (!searchTerm.trim()) return true;
        return generation.prompt.toLowerCase().includes(searchTerm.toLowerCase());
      });
  }, [generations, searchTerm, statusFilter]);

  const badgeClass = (status) => {
    if (status === 'completed') return 'status-badge status-completed';
    if (status === 'processing') return 'status-badge status-processing';
    if (status === 'failed') return 'status-badge status-failed';
    return 'status-badge';
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="grid grid-2 dashboard-top" style={{ gap: '32px' }}>
          <div className="card">
            <div className="section-header">
              <div>
                <p className="eyebrow">Create</p>
                <h2>Generate your next image</h2>
              </div>
              <span className="badge">{user?.subscriptionTier || 'Free'}</span>
            </div>

            <form onSubmit={handleGenerate} className="form-grid">
              <label className="form-label">
                Prompt
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe what you want to generate..."
                  className="input-area"
                />
              </label>

              <div className="input-group">
                <label className="form-label">
                  Model
                  <select value={model} onChange={(e) => setModel(e.target.value)} className="input-field">
                    <option value="hugging-face">Stable Diffusion</option>
                    <option value="replicate">Replicate</option>
                  </select>
                </label>

                <label className="form-label">
                  Resolution
                  <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="input-field">
                    <option value="1024x1024">1024x1024</option>
                    <option value="1792x1024">1792x1024 (Wide)</option>
                    <option value="1024x1792">1024x1792 (Tall)</option>
                  </select>
                </label>

                <label className="form-label">
                  Style
                  <select value={style} onChange={(e) => setStyle(e.target.value)} className="input-field">
                    <option value="realistic">Realistic</option>
                    <option value="artistic">Artistic</option>
                    <option value="cartoon">Cartoon</option>
                    <option value="abstract">Abstract</option>
                  </select>
                </label>
              </div>

              <button type="submit" className="btn btn-primary" disabled={isGenerating || isLoading}>
                {isGenerating ? 'Generating...' : `Generate Image (${user?.credits || 0} credits)`}
              </button>
            </form>

            <div className="info-panel">
              <div>
                <strong>Credits remaining:</strong> {user?.credits || 0}
              </div>
              <div>
                <strong>Daily usage:</strong> {user?.generationsToday || 0}/{user?.maxGenerationsPerDay || 5}
              </div>
            </div>

            <div className="template-panel">
              <p className="section-title">Prompt starters</p>
              <div className="prompt-grid">
                {promptTemplates.map((template) => (
                  <button
                    key={template}
                    type="button"
                    className={`prompt-chip ${selectedTemplate === template ? 'prompt-chip-active' : ''}`}
                    onClick={() => {
                      setPrompt(template);
                      setSelectedTemplate(template);
                    }}
                  >
                    <FiStar /> {template}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card stats-card">
            <h2>Your creative dashboard</h2>
            <div className="grid grid-2 stats-grid">
              <div className="stat-card">
                <span>Total</span>
                <strong>{generations.length}</strong>
              </div>
              <div className="stat-card">
                <span>Subscription</span>
                <strong>{user?.subscriptionTier || 'Free'}</strong>
              </div>
              <div className="stat-card">
                <span>Remaining credits</span>
                <strong>{user?.credits || 0}</strong>
              </div>
              <div className="stat-card">
                <span>Next renewal</span>
                <strong>{user?.nextBillingDate || 'Monthly'}</strong>
              </div>
            </div>

            <div className="filter-bar">
              <div className="search-field">
                <FiSearch />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search prompts"
                />
              </div>

              <div className="status-filter">
                <FiFilter />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="all">All statuses</option>
                  <option value="completed">Completed</option>
                  <option value="processing">Processing</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="section-title">Recent generations</h2>

          {filteredGenerations.length === 0 ? (
            <div className="empty-state">
              <p>No generations match your filter. Try another search or generate a new image.</p>
            </div>
          ) : (
            <div className="grid grid-3">
              {filteredGenerations.map((generation) => (
                <div key={generation._id} className="card generation-card">
                  <div className="generation-image">
                    {generation?.imageData || generation?.imageUrl ? (
                      <img src={generation?.imageData || generation?.imageUrl} alt={generation.prompt} />
                    ) : generation.status === 'processing' ? (
                      <div className="spinner"></div>
                    ) : generation.status === 'failed' ? (
                      <div className="error-state">{generation.errorMessage || 'Generation failed'}</div>
                    ) : (
                      <div className="empty-state">Waiting for image</div>
                    )}
                  </div>

                  <div className="generation-body">
                    <div className="generation-header">
                      <span className={badgeClass(generation.status)}>{generation.status}</span>
                      <button type="button" className="btn btn-ghost small" onClick={() => handleCopyPrompt(generation.prompt)}>
                        <FiCopy /> Copy
                      </button>
                    </div>
                    <p className="generation-prompt">{generation.prompt}</p>
                    <div className="generation-meta">
                      <span>{generation.model || 'Model'}</span>
                      <span>{generation.resolution || '1024x1024'}</span>
                    </div>
                    <div className="generation-actions">
                      {(generation.imageData || generation.imageUrl) && (
                        <a href={generation.imageData || generation.imageUrl} download className="btn btn-outline small">
                          <FiDownload /> Download
                        </a>
                      )}
                      <button type="button" className="btn btn-outline small" onClick={() => handleDelete(generation._id)}>
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
