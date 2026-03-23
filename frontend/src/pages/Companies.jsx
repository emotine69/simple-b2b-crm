import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Search, Building2, Plus, Users, Trash2, X } from 'lucide-react';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Add Modal State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', industry: '', website: '' });

  useEffect(() => {
    fetchCompanies();
  }, [searchQuery]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/companies?search=${searchQuery}`);
      setCompanies(res.data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Mute card click
    if (!window.confirm("Bạn có chắc chắn muốn xoá công ty này?")) return;
    try {
      await api.delete(`/companies/${id}`);
      setCompanies(companies.filter(c => c.id !== id));
    } catch (error) {
      console.error('Lỗi khi xoá:', error);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/companies', formData);
      setCompanies([res.data, ...companies]);
      setShowModal(false);
      setFormData({ name: '', industry: '', website: '' });
    } catch (error) {
      console.error('Lỗi khi thêm mới:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Doanh Nghiệp</h1>
          <p className="mt-2 text-sm text-gray-500">Quản lý các mối quan hệ đối tác B2B của bạn.</p>
        </div>
        
        <button 
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Thêm Doanh Nghiệp
        </button>
      </div>

      <div className="relative mb-8 shadow-sm rounded-2xl bg-white border border-gray-200">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-5 text-gray-900 text-lg rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 bg-transparent placeholder-gray-400"
          placeholder="Tìm kiếm nhanh tên doanh nghiệp..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading && companies.length === 0 ? (
        <div className="flex justify-center p-12">
          <div className="animate-pulse flex space-x-4"><p className="text-gray-400 text-lg">Đang tải...</p></div>
        </div>
      ) : companies.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
          <Building2 className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <p className="text-xl font-medium text-gray-900">Không tìm thấy doanh nghiệp nào</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div 
              key={company.id} 
              onClick={() => navigate(`/companies/${company.id}`)}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative group"
            >
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button 
                    onClick={(e) => handleDelete(e, company.id)}
                    className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-full transition-colors"
                    title="Xoá Công Ty"
                 >
                    <Trash2 className="w-5 h-5" />
                 </button>
              </div>

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="pr-8">
                    <h3 className="text-lg font-bold text-gray-900 truncate">{company.name}</h3>
                    <p className="text-sm text-gray-500">{company.industry || 'Chưa cập nhật ngành'}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500 gap-2">
                  <Users className="w-4 h-4" />
                  <span>{company.contacts?.length || 0} nhân sự chủ chốt</span>
                </div>
                <div className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  Xem chi tiết &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL THÊM CÔNG TY */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-bold text-gray-900">Thêm Doanh Nghiệp Mới</h3>
               <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                  <X className="w-6 h-6" />
               </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tên doanh nghiệp (*)</label>
                <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors outline-none" 
                       value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="VD: Tập đoàn Alpha" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ngành nghề</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors outline-none" 
                       value={formData.industry} onChange={(e) => setFormData({...formData, industry: e.target.value})} placeholder="VD: Bất động sản" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors outline-none" 
                       value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} placeholder="VD: alpha.com.vn" />
              </div>
              <div className="pt-4 mt-6 border-t border-gray-100 flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 cursor-pointer">
                  Hủy bỏ
                </button>
                <button type="submit" className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 cursor-pointer shadow-sm">
                  Lưu & Thêm mới
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Companies;
