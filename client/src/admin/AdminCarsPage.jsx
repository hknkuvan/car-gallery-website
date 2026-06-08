import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Star, Eye, Loader2 } from 'lucide-react';
import { carService } from '../services/carService';
import { formatPrice, formatMileage, getStatusBadge } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

const AdminCarsPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    document.title = 'Araç Yönetimi — Admin';
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const { data } = await carService.getCars({ limit: 100 });
      setCars(data.cars);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu aracı silmek istediğinize emin misiniz?')) return;
    try {
      await carService.deleteCar(id);
      setCars(cars.filter(c => c._id !== id));
      toast.success('Araç silindi.');
    } catch (err) { toast.error('Silme hatası.'); }
  };

  const handleStatus = async (id, status) => {
    try {
      const { data } = await carService.updateStatus(id, status);
      setCars(cars.map(c => c._id === id ? data : c));
      toast.success('Durum güncellendi.');
    } catch (err) { toast.error('Güncelleme hatası.'); }
  };

  const handleFeatured = async (id) => {
    try {
      const { data } = await carService.toggleFeatured(id);
      setCars(cars.map(c => c._id === id ? data : c));
    } catch (err) { toast.error('Hata oluştu.'); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-dark">Araç Yönetimi</h1>
        <Link to="/admin/cars/new" className="btn-primary gap-2 !text-sm"><Plus className="w-4 h-4" /> Yeni Araç</Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Araç</th>
                <th className="text-left px-4 py-3 font-medium">Fiyat</th>
                <th className="text-left px-4 py-3 font-medium">Km</th>
                <th className="text-left px-4 py-3 font-medium">Durum</th>
                <th className="text-left px-4 py-3 font-medium">Öne Çıkan</th>
                <th className="text-right px-4 py-3 font-medium">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {cars.map(car => {
                const badge = getStatusBadge(car.status);
                return (
                  <tr key={car._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={car.images?.[0] || ''} alt="" className="w-14 h-10 rounded-lg object-cover bg-gray-100" onError={e => e.target.style.display = 'none'} />
                        <div>
                          <p className="font-medium text-dark">{car.brand} {car.model}</p>
                          <p className="text-xs text-gray-400">{car.year} · {car.version}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium">{formatPrice(car.price)}</td>
                    <td className="px-4 py-3 text-gray-500">{formatMileage(car.mileage)}</td>
                    <td className="px-4 py-3">
                      <select value={car.status} onChange={e => handleStatus(car._id, e.target.value)} className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white">
                        <option value="available">Satılık</option>
                        <option value="sold">Satıldı</option>
                        <option value="reserved">Rezerve</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleFeatured(car._id)} className={`${car.isFeatured ? 'text-amber-500' : 'text-gray-300'} hover:text-amber-500 transition-colors`}>
                        <Star className="w-5 h-5" fill={car.isFeatured ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/cars/${car._id}`} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50"><Eye className="w-4 h-4" /></Link>
                        <Link to={`/admin/cars/edit/${car._id}`} className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg hover:bg-primary-50"><Edit className="w-4 h-4" /></Link>
                        <button onClick={() => handleDelete(car._id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {cars.length === 0 && <p className="text-center text-gray-400 py-10">Henüz araç eklenmemiş.</p>}
      </div>
    </div>
  );
};

export default AdminCarsPage;
