'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

export default function PricingManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const supportPlans = data.supportPlans || [];
  const pricingTiers = data.pricingTiers || [];

  const [activeTab, setActiveTab] = useState<'support' | 'project'>('support');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    monthlyPrice: 50000,
    annualPrice: 40000,
    currency: '৳',
    description: '',
    features: '',
    notIncluded: '',
    highlight: false,
    cta: 'Select Plan',
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const currentCollection = activeTab === 'support' ? 'supportPlans' : 'pricingTiers';
  const currentList = activeTab === 'support' ? supportPlans : pricingTiers;

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      id: `plan-${Date.now()}`,
      name: '',
      monthlyPrice: activeTab === 'support' ? 50000 : 250000,
      annualPrice: activeTab === 'support' ? 40000 : 200000,
      currency: '৳',
      description: '',
      features: 'Dedicated Support Engineer, Monthly Audits, SLA Guarantee',
      notIncluded: '',
      highlight: false,
      cta: activeTab === 'support' ? 'Get Support' : 'Start Your Project',
    });
    setModalOpen(true);
  };

  const openEditModal = (plan: any) => {
    setEditingItem(plan);
    setFormData({
      id: plan.name, // unique identifier for plans
      name: plan.name,
      monthlyPrice: plan.monthlyPrice ?? 0,
      annualPrice: plan.annualPrice ?? 0,
      currency: plan.currency || '৳',
      description: plan.description,
      features: Array.isArray(plan.features) ? plan.features.join('\n') : plan.features || '',
      notIncluded: Array.isArray(plan.notIncluded) ? plan.notIncluded.join('\n') : plan.notIncluded || '',
      highlight: Boolean(plan.highlight),
      cta: plan.cta || 'Select Plan',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const featArray = formData.features
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    const notIncArray = formData.notIncluded
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    const payload = {
      name: formData.name,
      monthlyPrice: formData.monthlyPrice === 0 ? null : Number(formData.monthlyPrice),
      annualPrice: formData.annualPrice === 0 ? null : Number(formData.annualPrice),
      currency: formData.currency,
      description: formData.description,
      features: featArray,
      notIncluded: notIncArray,
      highlight: formData.highlight,
      ...(activeTab === 'project' ? { cta: formData.cta } : {}),
    };

    if (editingItem) {
      const ok = await updateItem(currentCollection, editingItem.name, payload);
      if (ok) showToast('Plan updated successfully!');
    } else {
      const ok = await addItem(currentCollection, payload);
      if (ok) showToast('New plan added!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem(currentCollection, itemToDelete.name);
    if (ok) showToast('Plan removed.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Pricing & Support Packages</h2>
          <p className="crud-subtitle">
            Configure monthly & annual subscription plans and enterprise milestone packages in BDT (৳).
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add {activeTab === 'support' ? 'Support Plan' : 'Project Tier'}
        </button>
      </div>

      {/* Tabs */}
      <div className="pricing-tabs">
        <button
          className={`tab-btn ${activeTab === 'support' ? 'active' : ''}`}
          onClick={() => setActiveTab('support')}
        >
          🛡️ Support Plans ({supportPlans.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'project' ? 'active' : ''}`}
          onClick={() => setActiveTab('project')}
        >
          🚀 Project Pricing Tiers ({pricingTiers.length})
        </button>
      </div>

      <div className="cards-grid">
        {currentList.map((plan: any) => (
          <div
            key={plan.name}
            className={`plan-card ${plan.highlight ? 'highlight-plan' : ''}`}
          >
            {plan.highlight && <div className="popular-ribbon">⭐ Featured Choice</div>}

            <div className="card-top">
              <h3 className="card-title">{plan.name}</h3>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Plan"
                  onClick={() => openEditModal(plan)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Plan"
                  onClick={() => {
                    setItemToDelete(plan);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <div className="price-display">
              {plan.monthlyPrice ? (
                <>
                  <span className="curr">{plan.currency || '৳'}</span>
                  <span className="amount">
                    {Number(plan.monthlyPrice).toLocaleString()}
                  </span>
                  <span className="period">/month</span>
                </>
              ) : (
                <span className="custom-price">Custom Architecture</span>
              )}
            </div>

            <p className="card-desc">{plan.description}</p>

            <div className="features-section">
              <span className="feat-title">Included Features:</span>
              <div className="feat-list">
                {plan.features?.map((f: string, i: number) => (
                  <div key={i} className="feat-row included">
                    <span>✓</span> {f}
                  </div>
                ))}
                {plan.notIncluded?.map((f: string, i: number) => (
                  <div key={i} className="feat-row excluded">
                    <span>✕</span> {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          editingItem
            ? `Edit ${activeTab === 'support' ? 'Support Plan' : 'Project Tier'}`
            : `Add ${activeTab === 'support' ? 'Support Plan' : 'Project Tier'}`
        }
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-group">
            <label>Plan Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Pro Support / Professional Suite"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label>Monthly Price (BDT) (0 for custom)</label>
              <input
                type="number"
                placeholder="e.g. 95000"
                value={formData.monthlyPrice}
                onChange={(e) => setFormData({ ...formData, monthlyPrice: Number(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Annual Price (BDT)</label>
              <input
                type="number"
                placeholder="e.g. 79000"
                value={formData.annualPrice}
                onChange={(e) => setFormData({ ...formData, annualPrice: Number(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Currency Symbol</label>
              <input
                type="text"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              rows={2}
              required
              placeholder="Short description of target audience and benefits..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Features (One per line)</label>
            <textarea
              rows={4}
              placeholder="Dedicated support engineer&#10;Monthly audits&#10;1-hour rapid SLA response"
              value={formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Not Included / Excluded (One per line)</label>
            <textarea
              rows={2}
              placeholder="24/7 overnight hotline&#10;Custom AI models"
              value={formData.notIncluded}
              onChange={(e) => setFormData({ ...formData, notIncluded: e.target.value })}
            />
          </div>

          <div className="highlight-toggle-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.highlight}
                onChange={(e) => setFormData({ ...formData, highlight: e.target.checked })}
              />
              <span>⭐ Mark as Featured / Highlighted Plan</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Create Plan'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Plan"
        message={`Are you sure you want to remove '${itemToDelete?.name}'?`}
        onConfirm={handleDelete}
        onCancel={() => {
          setDeleteConfirmOpen(false);
          setItemToDelete(null);
        }}
      />

      <style jsx>{`
        .crud-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .crud-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .crud-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }
        .crud-subtitle {
          font-size: 0.85rem;
          color: #94a3b8;
        }
        .pricing-tabs {
          display: flex;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 6px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          width: fit-content;
        }
        .tab-btn {
          padding: 8px 18px;
          border-radius: 8px;
          background: none;
          border: none;
          color: #94a3b8;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .tab-btn.active {
          background: rgba(108, 99, 255, 0.25);
          color: white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }
        .plan-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          position: relative;
          transition: all 0.2s;
        }
        .plan-card.highlight-plan {
          border-color: rgba(0, 212, 255, 0.4);
          background: rgba(13, 20, 36, 0.9);
          box-shadow: 0 0 25px rgba(0, 212, 255, 0.15);
        }
        .popular-ribbon {
          position: absolute;
          top: -12px;
          right: 20px;
          background: linear-gradient(135deg, #00d4ff, #6c63ff);
          color: #060913;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(0, 212, 255, 0.4);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .card-actions {
          display: flex;
          gap: 6px;
        }
        .btn-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
        }
        .btn-icon.edit:hover { background: rgba(0, 212, 255, 0.2); }
        .btn-icon.delete:hover { background: rgba(239, 68, 68, 0.2); }
        .card-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: white;
        }
        .price-display {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }
        .curr {
          font-size: 1.3rem;
          font-weight: 700;
          color: #00d4ff;
        }
        .amount {
          font-size: 1.8rem;
          font-weight: 800;
          color: white;
          font-family: 'Space Grotesk', sans-serif;
        }
        .period {
          font-size: 0.8rem;
          color: #64748b;
        }
        .custom-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: #a5b4fc;
        }
        .card-desc {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.5;
        }
        .features-section {
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .feat-title {
          font-size: 0.75rem;
          font-weight: 700;
          color: #cbd5e1;
          text-transform: uppercase;
        }
        .feat-list {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .feat-row {
          font-size: 0.8rem;
          display: flex;
          gap: 8px;
          line-height: 1.4;
        }
        .feat-row.included {
          color: #cbd5e1;
        }
        .feat-row.included span {
          color: #10b981;
          font-weight: bold;
        }
        .feat-row.excluded {
          color: #64748b;
        }
        .feat-row.excluded span {
          color: #ef4444;
          font-weight: bold;
        }
        .crud-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-row-3 {
          display: grid;
          grid-template-columns: 2fr 2fr 1fr;
          gap: 0.75rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #cbd5e1;
          text-transform: uppercase;
        }
        .form-group input,
        .form-group textarea {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 10px 14px;
          color: white;
          font-size: 0.9rem;
          outline: none;
          font-family: inherit;
        }
        .highlight-toggle-row {
          background: rgba(0, 212, 255, 0.06);
          border: 1px dashed rgba(0, 212, 255, 0.3);
          border-radius: 10px;
          padding: 10px 14px;
        }
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          font-size: 0.85rem;
          color: #cbd5e1;
        }
        .checkbox-label input {
          width: 18px;
          height: 18px;
          cursor: pointer;
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 1rem;
        }
        .btn-cancel {
          padding: 10px 20px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-primary-admin {
          padding: 10px 20px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          color: white;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .admin-toast {
          position: fixed;
          top: 24px;
          right: 24px;
          background: #10b981;
          color: white;
          padding: 12px 20px;
          border-radius: 10px;
          font-weight: 600;
          z-index: 99999;
        }
      `}</style>
    </div>
  );
}
