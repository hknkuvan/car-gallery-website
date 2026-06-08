import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, Loader2, Car } from 'lucide-react';
import CarCard from '../components/cards/CarCard';
import { carService } from '../services/carService';

const filterOptions = {
  brands: ['BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Toyota', 'Renault', 'Peugeot', 'Ford', 'Hyundai', 'Fiat'],
  fuelTypes: ['Benzin', 'Dizel', 'Hibrit', 'Elektrik', 'LPG', 'Benzin & LPG'],
  transmissions: ['Otomatik', 'Manuel', 'Yarı Otomatik'],
  bodyTypes: ['Sedan', 'Hatchback', 'SUV', 'Crossover', 'Coupe', 'Cabrio', 'Station Wagon', 'MPV', 'Pick-up'],
  sortOptions: [
    { value: 'newest', label: 'En Yeni' },
    { value: 'oldest', label: 'En Eski' },
    { value: 'price_asc', label: 'Fiyat: Düşükten Yükseğe' },
    { value: 'price_desc', label: 'Fiyat: Yüksekten Düşüğe' },
    { value: 'mileage_asc', label: 'En Düşük Kilometre' },
    { value: 'year_desc', label: 'En Yüksek Model Yılı' },
  ],
};

const CarsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    brand: searchParams.get('brand') || '',
    fuelType: searchParams.get('fuelType') || '',
    transmission: searchParams.get('transmission') || '',
    bodyType: searchParams.get('bodyType') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minYear: searchParams.get('minYear') || '',
    maxYear: searchParams.get('maxYear') || '',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page')) || 1,
  });

  useEffect(() => {
    document.title = 'Araçlar — Auto Gallery';
    fetchCars();
  }, [filters]);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.brand) params.brand = filters.brand;
      if (filters.fuelType) params.fuelType = filters.fuelType;
      if (filters.transmission) params.transmission = filters.transmission;
      if (filters.bodyType) params.bodyType = filters.bodyType;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.minYear) params.minYear = filters.minYear;
      if (filters.maxYear) params.maxYear = filters.maxYear;
      params.sort = filters.sort;
      params.page = filters.page;
      params.limit = 12;
      params.status = 'available';

      const { data } = await carService.getCars(params);
      setCars(data.cars);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const resetFilters = () => {
    setFilters({
      search: '', brand: '', fuelType: '', transmission: '', bodyType: '',
      minPrice: '', maxPrice: '', minYear: '', maxYear: '', sort: 'newest', page: 1,
    });
  };

  const hasActiveFilters = filters.brand || filters.fuelType || filters.transmission || filters.bodyType || filters.minPrice || filters.maxPrice || filters.minYear || filters.maxYear;

  return (
    <main className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-dark">Araçlarımız</h1>
          <p className="text-gray-500 mt-2">Geniş araç portföyümüzden size en uygun aracı bulun.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Marka, model veya anahtar kelime ara..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="input-field !pl-10"
              />
            </div>
            <select
              value={filters.sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="select-field md:w-56"
            >
              {filterOptions.sortOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`btn-secondary gap-2 ${hasActiveFilters ? '!border-primary-300 !text-primary-600' : ''}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtreler
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-primary-600 rounded-full" />
              )}
            </button>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  <select value={filters.brand} onChange={(e) => updateFilter('brand', e.target.value)} className="select-field text-sm">
                    <option value="">Tüm Markalar</option>
                    {filterOptions.brands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <select value={filters.fuelType} onChange={(e) => updateFilter('fuelType', e.target.value)} className="select-field text-sm">
                    <option value="">Tüm Yakıt Tipleri</option>
                    {filterOptions.fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                  <select value={filters.transmission} onChange={(e) => updateFilter('transmission', e.target.value)} className="select-field text-sm">
                    <option value="">Tüm Vites Tipleri</option>
                    {filterOptions.transmissions.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <select value={filters.bodyType} onChange={(e) => updateFilter('bodyType', e.target.value)} className="select-field text-sm">
                    <option value="">Tüm Kasa Tipleri</option>
                    {filterOptions.bodyTypes.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <input type="number" placeholder="Min Yıl" value={filters.minYear} onChange={(e) => updateFilter('minYear', e.target.value)} className="input-field text-sm w-full" />
                    <input type="number" placeholder="Max Yıl" value={filters.maxYear} onChange={(e) => updateFilter('maxYear', e.target.value)} className="input-field text-sm w-full" />
                  </div>
                  <input type="number" placeholder="Min Fiyat (₺)" value={filters.minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} className="input-field text-sm" />
                  <input type="number" placeholder="Max Fiyat (₺)" value={filters.maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} className="input-field text-sm" />
                  <button onClick={resetFilters} className="btn-secondary !text-sm gap-1 col-span-2 md:col-span-1">
                    <X className="w-4 h-4" /> Sıfırla
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            {loading ? 'Yükleniyor...' : `${total} araç bulundu`}
          </p>
        </div>

        {/* Cars Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          </div>
        ) : cars.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cars.map((car, i) => (
                <CarCard key={car._id} car={car} index={i} />
              ))}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: pages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setFilters(prev => ({ ...prev, page }))}
                    className={`w-10 h-10 rounded-lg font-medium text-sm transition-all ${
                      filters.page === page
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Araç Bulunamadı</h3>
            <p className="text-gray-400 mb-6">Aradığınız kriterlere uygun araç bulunamadı.</p>
            <button onClick={resetFilters} className="btn-primary">Filtreleri Sıfırla</button>
          </div>
        )}
      </div>
    </main>
  );
};

export default CarsPage;
