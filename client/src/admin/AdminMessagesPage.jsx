import { useState, useEffect } from 'react';
import { Trash2, Eye, Mail, Loader2 } from 'lucide-react';
import { contactService } from '../services/carService';
import { formatDate } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

const AdminMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    document.title = 'Mesajlar — Admin';
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const { data } = await contactService.getAll();
      setMessages(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const markRead = async (id) => {
    try {
      const { data } = await contactService.markAsRead(id);
      setMessages(msgs => msgs.map(m => m._id === id ? data : m));
    } catch (err) { toast.error('Hata oluştu.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu mesajı silmek istediğinize emin misiniz?')) return;
    try {
      await contactService.delete(id);
      setMessages(msgs => msgs.filter(m => m._id !== id));
      toast.success('Mesaj silindi.');
    } catch (err) { toast.error('Silme hatası.'); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-dark mb-6">Mesajlar</h1>
      <div className="space-y-3">
        {messages.map(msg => (
          <div key={msg._id} className={`bg-white rounded-xl border p-5 ${msg.isRead ? 'border-gray-100' : 'border-primary-200 bg-primary-50/30'}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-dark">{msg.name}</h3>
                  {!msg.isRead && <span className="w-2 h-2 bg-primary-600 rounded-full" />}
                </div>
                <p className="text-sm text-gray-500 mb-1">{msg.email} · {msg.phone}</p>
                <p className="text-sm font-medium text-gray-700 mb-1">Konu: {msg.subject}</p>
                <p className="text-sm text-gray-600">{msg.message}</p>
                <p className="text-xs text-gray-400 mt-2">{formatDate(msg.createdAt)}</p>
              </div>
              <div className="flex items-center gap-1">
                {!msg.isRead && (
                  <button onClick={() => markRead(msg._id)} className="p-2 text-gray-400 hover:text-emerald-600 rounded-lg hover:bg-emerald-50" title="Okundu İşaretle">
                    <Eye className="w-4 h-4" />
                  </button>
                )}
                <a href={`mailto:${msg.email}`} className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50"><Mail className="w-4 h-4" /></a>
                <button onClick={() => handleDelete(msg._id)} className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
        {messages.length === 0 && <p className="text-center text-gray-400 py-10">Henüz mesaj yok.</p>}
      </div>
    </div>
  );
};

export default AdminMessagesPage;
