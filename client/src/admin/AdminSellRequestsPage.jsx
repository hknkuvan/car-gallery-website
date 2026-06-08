import { useState, useEffect } from 'react';
import { Trash2, Loader2 } from 'lucide-react';
import { sellRequestService } from '../services/carService';
import { formatDate, formatPrice, formatMileage, getSellRequestStatus } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

const AdminSellRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    document.title = 'Satış Talepleri — Admin';
    fetch();
  }, []);

  const fetch = async () => {
    try { const { data } = await sellRequestService.getAll(); setRequests(data); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await sellRequestService.updateStatus(id, status);
      setRequests(r => r.map(x => x._id === id ? data : x));
      toast.success('Durum güncellendi.');
    } catch (err) { toast.error('Hata oluştu.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu talebi silmek istediğinize emin misiniz?')) return;
    try {
      await sellRequestService.delete(id);
      setRequests(r => r.filter(x => x._id !== id));
      toast.success('Talep silindi.');
    } catch (err) { toast.error('Silme hatası.'); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-dark mb-6">Araç Satış Talepleri</h1>
      <div className="space-y-3">
        {requests.map(req => {
          const st = getSellRequestStatus(req.status);
          return (
            <div key={req._id} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-dark">{req.name}</h3>
                    <span className={`badge ${st.class}`}>{st.text}</span>
                  </div>
                  <p className="text-sm text-gray-500">{req.email} · {req.phone}</p>
                  <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    <span className="text-gray-500">Araç: <strong className="text-dark">{req.brand} {req.model}</strong></span>
                    <span className="text-gray-500">Yıl: <strong className="text-dark">{req.year}</strong></span>
                    <span className="text-gray-500">Km: <strong className="text-dark">{formatMileage(req.mileage)}</strong></span>
                    {req.expectedPrice > 0 && <span className="text-gray-500">Fiyat: <strong className="text-dark">{formatPrice(req.expectedPrice)}</strong></span>}
                  </div>
                  {req.description && <p className="text-sm text-gray-600 mt-2">{req.description}</p>}
                  <p className="text-xs text-gray-400 mt-2">{formatDate(req.createdAt)}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <select value={req.status} onChange={e => updateStatus(req._id, e.target.value)} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white">
                    <option value="new">Yeni</option>
                    <option value="contacted">İletişime Geçildi</option>
                    <option value="closed">Kapatıldı</option>
                  </select>
                  <button onClick={() => handleDelete(req._id)} className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 self-end">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {requests.length === 0 && <p className="text-center text-gray-400 py-10">Henüz talep yok.</p>}
      </div>
    </div>
  );
};

export default AdminSellRequestsPage;
