import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { Building2, Globe, Users, ArrowLeft, Phone, Mail, Clock, Plus, Tag, MessageSquare, X, Trash2 } from 'lucide-react';

const CompanyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // States for Modals
  const [showContactModal, setShowContactModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);

  const [contactForm, setContactForm] = useState({ name: '', title: '', email: '', phone: '', buyingRole: 'User', relationshipStrength: 'Mới quen' });
  const [logForm, setLogForm] = useState({ contactId: '', type: 'Meeting', summary: '' });

  useEffect(() => {
    fetchCompanyData();
  }, [id]);

  const fetchCompanyData = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/companies/${id}`);
      setCompany(res.data);
    } catch (error) {
      console.error('Lỗi tải dữ liệu', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteContact = async (e, contactId) => {
     e.stopPropagation();
     if(!window.confirm("Bỏ nhân sự này khỏi công ty?")) return;
     try {
       await api.delete(`/contacts/${contactId}`);
       setCompany({ ...company, contacts: company.contacts.filter(c => c.id !== contactId) });
     } catch(err) { console.error('Delete error', err); }
  }

  const handleAddContact = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/contacts', { ...contactForm, companyId: parseInt(id) });
      setCompany({ ...company, contacts: [res.data, ...(company.contacts || [])] });
      setShowContactModal(false);
      setContactForm({ name: '', title: '', email: '', phone: '', buyingRole: 'User', relationshipStrength: 'Mới quen' });
    } catch (err) { console.error(err); }
  };

  const handleAddLog = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...logForm, companyId: parseInt(id), contactId: parseInt(logForm.contactId) };
      const res = await api.post('/interactions', payload);
      // Construct local interaction object with contact ref
      const contactRef = company.contacts.find(c => c.id === parseInt(logForm.contactId));
      const newInteraction = { ...res.data, contact: contactRef };
      
      setCompany({ ...company, interactions: [newInteraction, ...(company.interactions || [])] });
      setShowLogModal(false);
      setLogForm({ contactId: '', type: 'Meeting', summary: '' });
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="p-12 text-center text-gray-500 text-lg">Đang tải góc nhìn 360 độ...</div>;
  if (!company) return <div className="p-12 text-center text-red-500 font-bold text-xl">Không tìm thấy công ty!</div>;

  const roleColors = {
    'Decision Maker': 'bg-red-100 text-red-700 border-red-200',
    'Influencer': 'bg-blue-100 text-blue-700 border-blue-200',
    'Initiator': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'User': 'bg-gray-100 text-gray-700 border-gray-200'
  };

  const strengthColors = {
    'Mới quen': 'text-gray-500',
    'Khá thân': 'text-blue-500',
    'Đối tác chiến lược': 'text-green-600 font-bold'
  };

  const getRoleColor = (role) => roleColors[role] || 'bg-indigo-100 text-indigo-700 border-indigo-200';
  const getStrengthColor = (strength) => strengthColors[strength] || 'text-gray-700';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:pb-8 pb-32 relative">
      <button onClick={() => navigate('/companies')} className="mb-6 flex items-center text-gray-500 hover:text-gray-900 transition-colors cursor-pointer w-max">
        <ArrowLeft className="w-5 h-5 mr-2" />
        Quay lại tìm kiếm
      </button>

      {/* TỔNG QUAN CÔNG TY */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl text-blue-600 border border-blue-100/50">
              <Building2 className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{company.name}</h1>
              <div className="mt-2 flex items-center gap-4 text-sm font-medium text-gray-500">
                <span className="flex items-center gap-1.5"><Tag className="w-4 h-4" /> {company.industry || 'Chưa cập nhật'}</span>
                {company.website && (
                  <span className="flex items-center gap-1.5 text-blue-600 hover:underline">
                    <Globe className="w-4 h-4" /> <a href={`https://${company.website}`} target="_blank" rel="noreferrer">{company.website}</a>
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:flex gap-3">
             <button onClick={() => setShowLogModal(true)} className="px-5 py-3 text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm cursor-pointer flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Ghi Log Mới
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* CỘT NHÂN SỰ */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" /> Bản đồ Nhân Sự
            </h2>
            <button onClick={() => setShowContactModal(true)} className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer">
              <Plus className="w-4 h-4" /> Thêm Liên Hệ
            </button>
          </div>

          {!company.contacts || company.contacts.length === 0 ? (
            <p className="text-gray-500 bg-white p-6 rounded-2xl border border-dashed border-gray-200">Chưa có liên hệ nào được lưu tại đây.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {company.contacts.map(contact => (
                <div key={contact.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:border-blue-300 transition-colors relative group">
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100">
                     <button onClick={(e) => handleDeleteContact(e, contact.id)} className="p-1 text-red-300 hover:bg-red-100 hover:text-red-500 rounded-md cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                     </button>
                  </div>
                  <div className="flex justify-between items-start mb-3 pr-6">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg truncate w-32">{contact.name}</h3>
                      <p className="text-gray-500 text-sm font-medium">{contact.title || 'Chưa rõ chức vụ'}</p>
                    </div>
                    {contact.buyingRole && (
                      <span className={`px-3 py-1 text-[11px] font-bold rounded-full border ${getRoleColor(contact.buyingRole)} text-nowrap`}>
                        {contact.buyingRole}
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2 text-sm mt-4">
                    {contact.email && <p className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4 text-gray-400 shrink-0" /> <span className="truncate">{contact.email}</span></p>}
                    {contact.phone && <p className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4 text-gray-400 shrink-0" /> {contact.phone}</p>}
                    <p className="flex items-center gap-2 pt-2 mt-2 border-t border-gray-50">
                      Quan hệ: <span className={`truncate ${getStrengthColor(contact.relationshipStrength)}`}>{contact.relationshipStrength || 'Chưa đánh giá'}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CỘT TƯƠNG TÁC */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-2">
            <Clock className="w-6 h-6 text-indigo-600" /> Lịch sử làm việc
          </h2>
          
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            {!company.interactions || company.interactions.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">Chưa có giao tiếp nào được ghi log lại.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {company.interactions.map(interaction => (
                  <div key={interaction.id} className="relative flex items-start gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                     <div className="flex items-center justify-center w-8 h-8 mt-1 rounded-full bg-indigo-50 text-indigo-600 shrink-0 shadow-sm">
                        <MessageSquare className="w-4 h-4" />
                     </div>
                     <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                           <span className="font-bold text-gray-900 text-sm">{interaction.type}</span>
                           <span className="text-xs font-medium text-gray-400 px-2 bg-gray-100 rounded-full">{new Date(interaction.date).toLocaleDateString('vi-VN')}</span>
                        </div>
                        <div className="text-xs text-indigo-600 font-medium mb-1">Trao đổi với: {interaction.contact?.name}</div>
                        <div className="text-sm text-gray-600 leading-relaxed">{interaction.summary}</div>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* MOBILE STICKY BARS */}
      <div className="fixed inset-x-0 bottom-0 p-4 bg-white/90 backdrop-blur border-t border-gray-200 flex justify-center gap-4 z-40 md:hidden shadow-lg">
        <button onClick={() => setShowLogModal(true)} className="flex-1 py-4 text-base font-bold bg-indigo-600 active:bg-indigo-700 text-white rounded-2xl shadow flex items-center justify-center gap-2 cursor-pointer transition-colors">
          <MessageSquare className="w-5 h-5" /> Ghi Log
        </button>
        <button onClick={() => setShowContactModal(true)} className="flex-1 py-4 text-base font-bold bg-gray-100 active:bg-gray-200 text-gray-900 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center gap-2 cursor-pointer transition-colors">
          <Plus className="w-5 h-5" /> Thêm LH
        </button>
      </div>

      {/* MODAL THÊM CÔNG TACT */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setShowContactModal(false)}></div>
          <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6 sm:p-8 animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-bold text-gray-900">Thêm Người Liên Hệ</h3>
               <button onClick={() => setShowContactModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleAddContact} className="space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Tên nhân sự (*)</label>
                <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={contactForm.name} onChange={e => setContactForm({...contactForm, name: e.target.value})} placeholder="VD: Nguyễn Văn A" />
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Chức vụ</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={contactForm.title} onChange={e => setContactForm({...contactForm, title: e.target.value})} placeholder="VD: Giám đốc" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                   <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} />
                 </div>
                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Điện thoại</label>
                   <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={contactForm.phone} onChange={e => setContactForm({...contactForm, phone: e.target.value})} />
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Vai trò mua hàng</label>
                   <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={contactForm.buyingRole} onChange={e => setContactForm({...contactForm, buyingRole: e.target.value})}>
                     {['Decision Maker', 'Influencer', 'Initiator', 'User'].map(i => <option key={i} value={i}>{i}</option>)}
                   </select>
                 </div>
                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Đánh giá quan hệ</label>
                   <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={contactForm.relationshipStrength} onChange={e => setContactForm({...contactForm, relationshipStrength: e.target.value})}>
                     {['Mới quen', 'Khá thân', 'Đối tác chiến lược'].map(i => <option key={i} value={i}>{i}</option>)}
                   </select>
                 </div>
              </div>
              <div className="pt-4 mt-6 border-t border-gray-100 flex gap-3">
                <button type="submit" className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-sm">Lưu Contact</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL GHI LOG */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setShowLogModal(false)}></div>
          <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6 sm:p-8 animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-bold text-gray-900">Ghi Lịch Sử Tương Tác</h3>
               <button onClick={() => setShowLogModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            <form onSubmit={handleAddLog} className="space-y-4">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Loại trao đổi (*)</label>
                 <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" value={logForm.type} onChange={e => setLogForm({...logForm, type: e.target.value})}>
                   {['Meeting', 'Call', 'Email', 'Event'].map(i => <option key={i} value={i}>{i}</option>)}
                 </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Trao đổi với ai? (*)</label>
                <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" value={logForm.contactId} onChange={e => setLogForm({...logForm, contactId: e.target.value})}>
                  <option value="" disabled>-- Chọn người liên hệ --</option>
                  {company.contacts?.map(c => <option key={c.id} value={c.id}>{c.name} ({c.title})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tóm tắt nội dung / Quyết định (*)</label>
                <textarea required rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" value={logForm.summary} onChange={e => setLogForm({...logForm, summary: e.target.value})} placeholder="Ghi lại các ý chính đã thống nhất..."></textarea>
              </div>
              <div className="pt-4 mt-6 border-t border-gray-100 flex gap-3">
                <button type="submit" className="flex-1 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 shadow-sm">Lưu Ý Tương Tác</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default CompanyDetail;
