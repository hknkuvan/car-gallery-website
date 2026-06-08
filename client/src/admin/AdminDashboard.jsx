import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Car, ShoppingCart, BookmarkCheck, Star, MessageSquare, FileText, Plus, ArrowRight, Loader2 } from 'lucide-react';
import { carService, contactService, sellRequestService } from '../services/carService';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [msgCount, setMsgCount] = useState(0);
  const [reqCount, setReqCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Dashboard — Admin';
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [s, m, r] = await Promise.all([
        carService.getStats(),
        contactService.getAll(),
        sellRequestService.getAll(),
      ]);
      setStats(s.data);
      setMsgCount(m.data.length);
      setReqCount(r.data.length);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;

  const cards = [
    { label: 'Toplam Araç', value: stats?.total || 0, icon: Car, color: 'bg-blue-500' },
    { label: 'Satılık', value: stats?.available || 0, icon: ShoppingCart, color: 'bg-emerald-500' },
    { label: 'Satıldı', value: stats?.sold || 0, icon: BookmarkCheck, color: 'bg-red-500' },
    { label: 'Rezerve', value: stats?.reserved || 0, icon: BookmarkCheck, color: 'bg-amber-500' },
    { label: 'Öne Çıkan', value: stats?.featured || 0, icon: Star, color: 'bg-purple-500' },
    { label: 'Mesajlar', value: msgCount, icon: MessageSquare, color: 'bg-cyan-500' },
    { label: 'Satış Talepleri', value: reqCount, icon: FileText, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-dark">Dashboard</h1>
        <Link to="/admin/cars/new" className="btn-primary gap-2 !text-sm"><Plus className="w-4 h-4" /> Araç Ekle</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${c.color} rounded-xl flex items-center justify-center`}>
                <c.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-dark">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/cars" className="bg-white rounded-xl p-6 border border-gray-100 hover:border-primary-200 transition-colors group">
          <Car className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-bold text-dark">Araç Yönetimi</h3>
          <p className="text-sm text-gray-400 mt-1">Araçları ekle, düzenle, sil</p>
          <span className="text-primary-600 text-sm font-medium flex items-center gap-1 mt-3 group-hover:gap-2 transition-all">Git <ArrowRight className="w-4 h-4" /></span>
        </Link>
        <Link to="/admin/messages" className="bg-white rounded-xl p-6 border border-gray-100 hover:border-primary-200 transition-colors group">
          <MessageSquare className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-bold text-dark">Mesajlar</h3>
          <p className="text-sm text-gray-400 mt-1">İletişim form mesajları</p>
          <span className="text-primary-600 text-sm font-medium flex items-center gap-1 mt-3 group-hover:gap-2 transition-all">Git <ArrowRight className="w-4 h-4" /></span>
        </Link>
        <Link to="/admin/sell-requests" className="bg-white rounded-xl p-6 border border-gray-100 hover:border-primary-200 transition-colors group">
          <FileText className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-bold text-dark">Satış Talepleri</h3>
          <p className="text-sm text-gray-400 mt-1">Araç satış talepleri</p>
          <span className="text-primary-600 text-sm font-medium flex items-center gap-1 mt-3 group-hover:gap-2 transition-all">Git <ArrowRight className="w-4 h-4" /></span>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
