import React, { useState, useEffect } from 'react';
import GreenhouseCard from '../components/GreenhouseCard';
import { greenhouseService } from '../services/greenhouseService';

const GreenhousesPage = () => {
  const [greenhouses, setGreenhouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    crop_type: '',
    area_m2: '',
    status: 'active',
  });

  useEffect(() => {
    loadGreenhouses();
  }, []);

  const loadGreenhouses = async () => {
    try {
      const data = await greenhouseService.getAll();
      setGreenhouses(data);
      setLoading(false);
    } catch (error) {
      console.error('Load greenhouses error:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await greenhouseService.create(formData);
      setShowModal(false);
      setFormData({ name: '', location: '', crop_type: '', area_m2: '', status: 'active' });
      loadGreenhouses();
    } catch (error) {
      console.error('Create greenhouse error:', error);
      alert('Sera oluşturulurken hata oluştu');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Bu serayı silmek istediğinizden emin misiniz?')) return;
    
    try {
      await greenhouseService.delete(id);
      loadGreenhouses();
    } catch (error) {
      console.error('Delete greenhouse error:', error);
      alert('Sera silinirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white text-xl">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Seralar</h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg font-medium transition-colors"
        >
          + Yeni Sera Ekle
        </button>
      </div>

      {greenhouses.length === 0 ? (
        <div className="bg-[#0f2137] rounded-lg p-12 border border-gray-800 text-center">
          <p className="text-gray-400 text-lg">Henüz sera eklenmemiş</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {greenhouses.map((greenhouse) => (
            <GreenhouseCard
              key={greenhouse.id}
              greenhouse={greenhouse}
              onDelete={handleDelete}
              onView={(g) => alert(`Sera detayı: ${g.name}`)}
            />
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#0f2137] rounded-lg p-8 border border-gray-800 w-full max-w-md">
            <h2 className="text-2xl font-bold text-white mb-6">Yeni Sera Ekle</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-300 mb-2 text-sm">Sera Adı *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0a1628] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-300 mb-2 text-sm">Konum</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0a1628] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-300 mb-2 text-sm">Ürün Tipi</label>
                <input
                  type="text"
                  value={formData.crop_type}
                  onChange={(e) => setFormData({ ...formData, crop_type: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0a1628] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-300 mb-2 text-sm">Alan (m²)</label>
                <input
                  type="number"
                  value={formData.area_m2}
                  onChange={(e) => setFormData({ ...formData, area_m2: e.target.value })}
                  className="w-full px-4 py-2 bg-[#0a1628] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg transition-colors"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GreenhousesPage;
