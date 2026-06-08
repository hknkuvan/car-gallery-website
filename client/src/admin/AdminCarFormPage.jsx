import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Loader2, ArrowLeft } from 'lucide-react';
import { carService } from '../services/carService';
import { useToast } from '../context/ToastContext';

const allFeatures = ['ABS','ESP','Airbag','Sunroof','Panoramik Cam Tavan','Deri Koltuk','Isıtmalı Koltuk','Geri Görüş Kamerası','Park Sensörü','Navigasyon','Bluetooth','Apple CarPlay','Android Auto','Cruise Control','LED Far','Xenon Far','Otomatik Klima'];

const AdminCarFormPage = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [form, setForm] = useState({
    brand: '', model: '', version: '', year: '', price: '', mileage: '', fuelType: 'Benzin',
    transmission: 'Otomatik', engineSize: '', horsepower: '', bodyType: 'Sedan', color: '',
    driveType: '', condition: 'İkinci El', warranty: 'Yok', location: '', description: '',
    features: [], status: 'available', isFeatured: false,
  });
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  useEffect(() => {
    document.title = isEdit ? 'Araç Düzenle — Admin' : 'Yeni Araç — Admin';
    if (isEdit) fetchCar();
  }, [id]);

  const fetchCar = async () => {
    try {
      const { data } = await carService.getCarById(id);
      setForm({ ...data, year: data.year.toString(), price: data.price.toString(), mileage: data.mileage.toString() });
      setExistingImages(data.images || []);
    } catch (err) { toast.error('Araç yüklenemedi.'); }
    finally { setFetching(false); }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const toggleFeature = (f) => {
    setForm(p => ({
      ...p,
      features: p.features.includes(f) ? p.features.filter(x => x !== f) : [...p.features, f]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach(key => {
        if (key === 'features') fd.append(key, form.features.join(','));
        else if (key !== 'images' && key !== '_id' && key !== '__v' && key !== 'createdAt' && key !== 'updatedAt') fd.append(key, form[key]);
      });
      if (isEdit && existingImages.length > 0) fd.append('existingImages', existingImages.join(','));
      Array.from(images).forEach(img => fd.append('images', img));

      if (isEdit) {
        await carService.updateCar(id, fd);
        toast.success('Araç güncellendi.');
      } else {
        await carService.createCar(fd);
        toast.success('Araç eklendi.');
      }
      navigate('/admin/cars');
    } catch (err) { toast.error(err.response?.data?.message || 'Bir hata oluştu.'); }
    finally { setLoading(false); }
  };

  if (fetching) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;

  return (
    <div>
      <button onClick={() => navigate('/admin/cars')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-4">
        <ArrowLeft className="w-4 h-4" /> Geri
      </button>
      <h1 className="text-2xl font-bold text-dark mb-6">{isEdit ? 'Araç Düzenle' : 'Yeni Araç Ekle'}</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ['brand','Marka *','text',true], ['model','Model *','text',true], ['version','Versiyon','text',false],
            ['year','Yıl *','number',true], ['price','Fiyat (₺) *','number',true], ['mileage','Kilometre *','number',true],
            ['engineSize','Motor Hacmi','text',false], ['horsepower','Motor Gücü','text',false], ['color','Renk','text',false], ['location','Konum','text',false],
          ].map(([name, label, type, req]) => (
            <div key={name}>
              <label className="text-sm text-gray-600 mb-1 block">{label}</label>
              <input name={name} type={type} value={form[name]} onChange={handleChange} className="input-field text-sm" required={req} />
            </div>
          ))}
          {[
            ['fuelType','Yakıt Tipi',['Benzin','Dizel','Hibrit','Elektrik','LPG','Benzin & LPG']],
            ['transmission','Vites',['Otomatik','Manuel','Yarı Otomatik']],
            ['bodyType','Kasa Tipi',['Sedan','Hatchback','SUV','Crossover','Coupe','Cabrio','Station Wagon','MPV','Pick-up']],
            ['driveType','Çekiş',['','Önden Çekiş','Arkadan İtiş','Dört Çeker (4WD)','Dört Çeker (AWD)']],
            ['condition','Durum',['İkinci El','Sıfır']],
            ['warranty','Garanti',['Yok','Var']],
            ['status','Satış Durumu',['available','sold','reserved']],
          ].map(([name, label, opts]) => (
            <div key={name}>
              <label className="text-sm text-gray-600 mb-1 block">{label}</label>
              <select name={name} value={form[name]} onChange={handleChange} className="select-field text-sm">
                {opts.map(o => <option key={o} value={o}>{o || 'Seçiniz'}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Açıklama</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field text-sm" />
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-2 block">Donanım & Özellikler</label>
          <div className="flex flex-wrap gap-2">
            {allFeatures.map(f => (
              <button key={f} type="button" onClick={() => toggleFeature(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${form.features.includes(f) ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} id="featured" className="w-4 h-4 text-primary-600 rounded" />
          <label htmlFor="featured" className="text-sm text-gray-600">Öne çıkan araç olarak işaretle</label>
        </div>

        {existingImages.length > 0 && (
          <div>
            <label className="text-sm text-gray-600 mb-2 block">Mevcut Görseller</label>
            <div className="flex gap-2 flex-wrap">
              {existingImages.map((img, i) => (
                <div key={i} className="relative w-24 h-16 rounded-lg overflow-hidden border border-gray-200">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setExistingImages(p => p.filter((_, idx) => idx !== i))} className="absolute top-0.5 right-0.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">×</button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Yeni Görseller</label>
          <input type="file" accept="image/*" multiple onChange={e => setImages(e.target.files)} className="input-field text-sm" />
        </div>

        <button type="submit" disabled={loading} className="btn-primary gap-2">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {loading ? 'Kaydediliyor...' : isEdit ? 'Güncelle' : 'Kaydet'}
        </button>
      </form>
    </div>
  );
};

export default AdminCarFormPage;
