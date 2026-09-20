import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_LEADS = [
  {
    id: 101,
    customerName: "Ananya Sharma",
    mobile: "+91 98765 43210",
    product: "Royal Ruby Kemp & Emerald Grid Choker Set",
    price: 5999,
    status: "New",
    date: "2026-08-26",
    notes: "Interested in bridal matching jhumkas."
  },
  {
    id: 102,
    customerName: "Priya Reddy",
    mobile: "+91 94401 23456",
    product: "Lakvena Ruby & Emerald Kundan Antique Jhumka Set",
    price: 3499,
    status: "Follow-up",
    date: "2026-08-25",
    notes: "Requested video call demo tomorrow at 4 PM."
  },
  {
    id: 103,
    customerName: "Sravanthi K.",
    mobile: "+91 98480 11223",
    product: "Royal Temple Lakshmi Long Haram Necklace",
    price: 8999,
    status: "Ordered",
    date: "2026-08-24",
    notes: "Payment confirmed via UPI. Dispatched via BlueDart."
  },
  {
    id: 104,
    customerName: "Meenakshi Iyer",
    mobile: "+91 99887 76655",
    product: "CZ Diamond Choker & Earrings Set",
    price: 4999,
    status: "New",
    date: "2026-08-26",
    notes: "Asked about delivery time to Chennai."
  },
  {
    id: 105,
    customerName: "Kavitha Rao",
    mobile: "+91 91234 56789",
    product: "Divine Emerald Pendant Gold Chain",
    price: 2999,
    status: "Follow-up",
    date: "2026-08-25",
    notes: "Comparing with another chain design."
  }
];

export const CrmPage = () => {
  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem('lakvena_crm_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Lead Form State
  const [formData, setFormData] = useState({
    customerName: '',
    mobile: '',
    product: '',
    price: '',
    status: 'New',
    notes: ''
  });

  useEffect(() => {
    localStorage.setItem('lakvena_crm_leads', JSON.stringify(leads));
  }, [leads]);

  // Lead status counters
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'New').length;
  const followUpLeads = leads.filter(l => l.status === 'Follow-up').length;
  const orderedLeads = leads.filter(l => l.status === 'Ordered').length;
  const totalValue = leads.reduce((sum, l) => sum + Number(l.price || 0), 0);

  // Filtered Leads
  const filteredLeads = leads.filter(lead => {
    const matchesTab = activeTab === 'All' || lead.status === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      lead.customerName.toLowerCase().includes(q) ||
      lead.mobile.toLowerCase().includes(q) ||
      lead.product.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const handleStatusChange = (id, newStatus) => {
    setLeads(leads.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
  };

  const handleDeleteLead = (id) => {
    if (window.confirm("Are you sure you want to remove this enquiry?")) {
      setLeads(leads.filter(lead => lead.id !== id));
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.mobile || !formData.product) {
      alert("Please fill in Customer Name, Mobile Number, and Product Interested.");
      return;
    }

    const newLeadObj = {
      id: Date.now(),
      customerName: formData.customerName,
      mobile: formData.mobile,
      product: formData.product,
      price: formData.price ? Number(formData.price) : 0,
      status: formData.status,
      date: new Date().toISOString().split('T')[0],
      notes: formData.notes || 'Added via CRM Dashboard.'
    };

    setLeads([newLeadObj, ...leads]);
    setFormData({ customerName: '', mobile: '', product: '', price: '', status: 'New', notes: '' });
    setShowAddModal(false);
  };

  const exportToCSV = () => {
    const headers = ["ID", "Customer Name", "Mobile", "Product Interested", "Price", "Status", "Date", "Notes"];
    const rows = leads.map(l => [
      l.id,
      `"${l.customerName}"`,
      `"${l.mobile}"`,
      `"${l.product}"`,
      l.price,
      l.status,
      l.date,
      `"${l.notes || ''}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Lakvena_CRM_Leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'New':
        return <span className="badge badge-primary px-2.5 py-1.5 font-weight-bold" style={{ backgroundColor: '#007bff' }}>✨ New</span>;
      case 'Follow-up':
        return <span className="badge badge-warning text-dark px-2.5 py-1.5 font-weight-bold" style={{ backgroundColor: '#ffc107' }}>📞 Follow-up</span>;
      case 'Ordered':
        return <span className="badge badge-success px-2.5 py-1.5 font-weight-bold" style={{ backgroundColor: '#28a745' }}>🎉 Ordered</span>;
      default:
        return <span className="badge badge-secondary px-2.5 py-1.5 font-weight-bold">{status}</span>;
    }
  };

  return (
    <div className="crm-page py-5 bg-light min-vh-100">
      <div className="container-fluid px-lg-5">
        {/* Header Strip */}
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 pb-3 border-bottom">
          <div>
            <div className="d-flex align-items-center mb-1">
              <span className="badge badge-pill px-3 py-1 font-weight-bold mr-2 text-white" style={{ backgroundColor: '#7A0016' }}>ADMIN DASHBOARD</span>
              <span className="text-muted small">Lakvena Collections CRM 👥</span>
            </div>
            <h2 className="font-weight-bold mb-0" style={{ color: '#7A0016', fontFamily: 'serif' }}>Customer Enquiry &amp; Sales CRM</h2>
          </div>

          <div className="mt-3 mt-md-0 d-flex flex-wrap" style={{ gap: '10px' }}>
            <button onClick={() => setShowAddModal(true)} className="btn btn-primary px-4 py-2 rounded-pill font-weight-bold shadow-sm" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
              <i className="icon-plus mr-1"></i> + New Customer Enquiry
            </button>
            <button onClick={exportToCSV} className="btn btn-outline-dark px-3 py-2 rounded-pill font-weight-bold" style={{ borderColor: '#D4AF37' }}>
              <i className="icon-download mr-1"></i> Export CSV
            </button>
          </div>
        </div>

        {/* 4 Summary Stats Cards */}
        <div className="row mb-4">
          <div className="col-6 col-md-3 mb-3">
            <div className="p-3 bg-white rounded-lg shadow-sm h-100 border-left" style={{ borderLeft: '4px solid #7A0016' }}>
              <small className="text-muted text-uppercase font-weight-bold">Total Enquiries</small>
              <h3 className="font-weight-bold mb-0 mt-1" style={{ color: '#7A0016' }}>{totalLeads}</h3>
              <small className="text-muted">₹{totalValue.toLocaleString()} Value</small>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-3">
            <div className="p-3 bg-white rounded-lg shadow-sm h-100 border-left" style={{ borderLeft: '4px solid #007bff' }}>
              <small className="text-muted text-uppercase font-weight-bold">New Leads</small>
              <h3 className="font-weight-bold mb-0 mt-1 text-primary">{newLeads}</h3>
              <small className="text-muted">Awaiting initial reply</small>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-3">
            <div className="p-3 bg-white rounded-lg shadow-sm h-100 border-left" style={{ borderLeft: '4px solid #ffc107' }}>
              <small className="text-muted text-uppercase font-weight-bold">In Follow-up</small>
              <h3 className="font-weight-bold mb-0 mt-1 text-warning" style={{ color: '#d99b00' }}>{followUpLeads}</h3>
              <small className="text-muted">Demo / video call scheduled</small>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-3">
            <div className="p-3 bg-white rounded-lg shadow-sm h-100 border-left" style={{ borderLeft: '4px solid #28a745' }}>
              <small className="text-muted text-uppercase font-weight-bold">Converted / Ordered</small>
              <h3 className="font-weight-bold mb-0 mt-1 text-success">{orderedLeads}</h3>
              <small className="text-muted">Successful sales</small>
            </div>
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="bg-white p-3 rounded-lg shadow-sm mb-4 border" style={{ border: '1px solid rgba(212,175,55,0.3)' }}>
          <div className="row align-items-center">
            {/* Tabs */}
            <div className="col-md-7 mb-3 mb-md-0">
              <div className="btn-group flex-wrap" role="group">
                {['All', 'New', 'Follow-up', 'Ordered'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`btn btn-sm font-weight-bold px-3 py-2 ${activeTab === tab ? 'btn-dark' : 'btn-outline-secondary'}`}
                    style={{ borderRadius: '20px', margin: '2px' }}
                  >
                    {tab} {tab === 'All' ? `(${totalLeads})` : tab === 'New' ? `(${newLeads})` : tab === 'Follow-up' ? `(${followUpLeads})` : `(${orderedLeads})`}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input */}
            <div className="col-md-5">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control rounded-left"
                  placeholder="Search customer, mobile, product..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ borderRadius: '20px 0 0 20px', fontSize: '13.5px' }}
                />
                <div className="input-group-append">
                  <button className="btn btn-outline-secondary rounded-right px-3" style={{ borderRadius: '0 20px 20px 0' }}>
                    <i className="icon-search"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CRM Customer Leads Table */}
        <div className="card border-0 shadow-sm rounded-lg overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0" style={{ fontSize: '14px' }}>
              <thead style={{ background: '#7A0016', color: '#ffffff' }}>
                <tr>
                  <th style={{ width: '180px' }}>Customer Name</th>
                  <th style={{ width: '150px' }}>Mobile</th>
                  <th>Product Interested</th>
                  <th style={{ width: '100px' }}>Price</th>
                  <th style={{ width: '140px' }}>Status</th>
                  <th style={{ width: '110px' }}>Date</th>
                  <th style={{ width: '180px' }}>Quick WhatsApp</th>
                  <th style={{ width: '90px' }} className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => {
                    const cleanPhone = lead.mobile.replace(/[^0-9]/g, '');
                    const waText = `Hi ${lead.customerName}! 👋 Greetings from Lakvena Collections. We are following up regarding your inquiry for "${lead.product}". Please let us know if you have any questions or would like a live video call demo!`;
                    const waUrl = `https://wa.me/${cleanPhone.length <= 10 ? '91' + cleanPhone : cleanPhone}?text=${encodeURIComponent(waText)}`;

                    return (
                      <tr key={lead.id}>
                        {/* Customer */}
                        <td className="font-weight-bold" style={{ color: '#7A0016' }}>
                          {lead.customerName}
                          {lead.notes && (
                            <small className="d-block text-muted font-weight-normal text-truncate" style={{ maxWidth: '170px' }}>
                              {lead.notes}
                            </small>
                          )}
                        </td>

                        {/* Mobile */}
                        <td className="font-weight-semibold">{lead.mobile}</td>

                        {/* Product */}
                        <td className="font-weight-medium">{lead.product}</td>

                        {/* Price */}
                        <td className="font-weight-bold text-dark">₹{lead.price.toLocaleString()}</td>

                        {/* Status Select */}
                        <td>
                          <select
                            className="form-control form-control-sm font-weight-bold border-0 shadow-xs"
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            style={{ 
                              borderRadius: '14px', 
                              fontSize: '12px',
                              backgroundColor: lead.status === 'New' ? '#e6f0ff' : lead.status === 'Follow-up' ? '#fff3cd' : '#d4edda',
                              color: lead.status === 'New' ? '#004085' : lead.status === 'Follow-up' ? '#856404' : '#155724'
                            }}
                          >
                            <option value="New">✨ New</option>
                            <option value="Follow-up">📞 Follow-up</option>
                            <option value="Ordered">🎉 Ordered</option>
                          </select>
                        </td>

                        {/* Date */}
                        <td className="text-muted small">{lead.date}</td>

                        {/* WhatsApp Button */}
                        <td>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-success rounded-pill px-3 font-weight-bold text-white shadow-xs"
                            style={{ backgroundColor: '#25D366', borderColor: '#25D366', fontSize: '11.5px' }}
                          >
                            <span className="icon-whatsapp mr-1"></span> Message
                          </a>
                        </td>

                        {/* Actions */}
                        <td className="text-center">
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="btn btn-sm btn-outline-danger border-0 rounded-circle"
                            title="Remove Lead"
                          >
                            <i className="icon-trash"></i> ✖
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-5 text-muted">
                      No customer enquiries found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add New Customer Lead Modal */}
      {showAddModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-lg border-0 shadow-lg">
              <div className="modal-header text-white" style={{ background: '#7A0016' }}>
                <h5 className="modal-title font-weight-bold">➕ Add New Customer Enquiry</h5>
                <button type="button" className="close text-white" onClick={() => setShowAddModal(false)}>
                  <span>&times;</span>
                </button>
              </div>

              <form onSubmit={handleAddSubmit}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="font-weight-bold small text-dark">Customer Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Ananya Sharma"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold small text-dark">Mobile / WhatsApp Number *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="font-weight-bold small text-dark">Product Interested *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Royal Ruby Kemp & Emerald Grid Choker Set"
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-6">
                      <div className="form-group">
                        <label className="font-weight-bold small text-dark">Price (₹)</label>
                        <input
                          type="number"
                          className="form-control"
                          placeholder="3499"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="col-6">
                      <div className="form-group">
                        <label className="font-weight-bold small text-dark">Status</label>
                        <select
                          className="form-control"
                          value={formData.status}
                          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                          <option value="New">✨ New</option>
                          <option value="Follow-up">📞 Follow-up</option>
                          <option value="Ordered">🎉 Ordered</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="form-group mb-0">
                    <label className="font-weight-bold small text-dark">Notes / Requirements</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      placeholder="e.g. Requested live video call demonstration..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer bg-light">
                  <button type="button" className="btn btn-outline-secondary rounded-pill font-weight-bold" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-pill px-4 font-weight-bold" style={{ backgroundColor: '#7A0016', borderColor: '#7A0016' }}>
                    Save Customer Lead
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrmPage;
