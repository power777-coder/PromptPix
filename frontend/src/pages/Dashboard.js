import React, { useState, useEffect } from 'react';
import { useGenerationStore, useAuthStore } from '../store/index';
import { FiDownload, FiTrash2, FiHeart } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, refreshUser } = useAuthStore();
  const { generations, createGeneration, deleteGeneration, fetchGenerations, isLoading } = useGenerationStore();
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('hugging-face');
  const [resolution, setResolution] = useState('1024x1024');
  const [style, setStyle] = useState('realistic');
  const [isGenerating, setIsGenerating] = useState(false);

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

    setIsGenerating(true);
    try {
      await createGeneration(prompt, model, resolution, style);
      await refreshUser();
      toast.success('Generation started! This may take a few moments...');
      setPrompt('');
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

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', padding: '40px 20px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '40px' }}>
          {/* Generator Panel */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Create New</h2>

            <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe what you want to generate..."
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'var(--dark-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    minHeight: '100px',
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Model</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'var(--dark-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="hugging-face">Stable Diffusion</option>
                  <option value="replicate">Replicate</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Resolution</label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'var(--dark-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="1024x1024">1024x1024</option>
                  <option value="1792x1024">1792x1024 (Wide)</option>
                  <option value="1024x1792">1024x1792 (Tall)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'var(--dark-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="realistic">Realistic</option>
                  <option value="artistic">Artistic</option>
                  <option value="cartoon">Cartoon</option>
                  <option value="abstract">Abstract</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isGenerating || isLoading}
                style={{ width: '100%' }}
              >
                {isGenerating ? 'Generating...' : `Generate Image (${user?.credits || 0} credits)`}
              </button>
            </form>

            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px' }}>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                <strong>Credits remaining:</strong> {user?.credits || 0}
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                <strong>Daily generations:</strong> {user?.generationsToday || 0}/{user?.maxGenerationsPerDay || 5}
              </p>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Your Stats</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ padding: '15px', backgroundColor: 'var(--dark-bg)', borderRadius: '8px' }}>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Total Generations</p>
                <p style={{ fontSize: '28px', fontWeight: '700', marginTop: '8px' }}>{generations.length}</p>
              </div>

              <div style={{ padding: '15px', backgroundColor: 'var(--dark-bg)', borderRadius: '8px' }}>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Subscription</p>
                <p style={{ fontSize: '28px', fontWeight: '700', marginTop: '8px', textTransform: 'capitalize' }}>
                  {user?.subscriptionTier}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div>
          <h2 style={{ marginBottom: '30px' }}>Your Generations</h2>

          {generations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <p style={{ fontSize: '18px', color: 'var(--text-secondary)' }}>No generations yet. Create your first one!</p>
            </div>
          ) : (
            <div className="grid grid-3">
              {generations
              ?.filter((generation) => generation && generation._id)
              .map((generation) => ( 
                <div key={generation?._id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: '100%',
                      height: '250px',
                      backgroundColor: 'var(--dark-bg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {generation?.imageData || generation?.imageUrl ? (
                      <img src={generation?.imageData || generation?.imageUrl} alt={generation?.prompt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : generation?.status === 'processing' ? (
                      <div className="spinner"></div>
                    ) : generation?.status === 'failed' ? (
                      <span style={{ color: 'var(--text-secondary)', padding: '20px', textAlign: 'center' }}>
                        {generation.errorMessage || 'Image generation failed'}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-secondary)' }}>Waiting for image</span>
                    )}
                  </div>

                  <div style={{ padding: '15px' }}>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                      {generation.prompt.substring(0, 50)}...
                    </p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                      {(generation.imageData || generation.imageUrl) && (
                        <a
                          href={generation.imageData || generation.imageUrl}
                          download
                          className="btn btn-outline"
                          style={{ flex: 1, padding: '8px', fontSize: '14px' }}
                        >
                          <FiDownload />
                        </a>
                      )}
                      <button
                        onClick={() => handleDelete(generation._id)}
                        className="btn btn-outline"
                        style={{ flex: 1, padding: '8px', fontSize: '14px' }}
                      >
                        <FiTrash2 />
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
