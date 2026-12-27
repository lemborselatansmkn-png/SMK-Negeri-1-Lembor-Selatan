import { useRef, type ChangeEvent } from 'react';
import { Upload } from 'lucide-react';
import { IMAGE_PRESETS } from '../../data/seedData';
import { SmartImage } from '../SmartImage';

interface ImagePickerFieldProps {
  idPrefix: string;
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  onError?: (msg: string) => void;
}

const MAX_IMAGE_BYTES = 600 * 1024;

export function ImagePickerField({
  idPrefix,
  label,
  value,
  onChange,
  onError,
}: ImagePickerFieldProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const presetMatch = IMAGE_PRESETS.some((p) => p.url === value);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onError?.('Pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      onError?.('Ukuran gambar maksimal 600 KB agar penyimpanan browser tetap ringan.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      onError?.('Gagal membaca file gambar.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label
        htmlFor={`${idPrefix}-preset`}
        className="block text-xs font-semibold text-slate-700"
      >
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-28 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
          <SmartImage
            src={value || IMAGE_PRESETS[0].url}
            alt="Pratinjau gambar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap gap-2">
            <select
              id={`${idPrefix}-preset`}
              value={presetMatch ? value : '__custom__'}
              onChange={(e) => {
                if (e.target.value !== '__custom__') {
                  onChange(e.target.value);
                }
              }}
              aria-label={`Pilih preset ${label}`}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800"
            >
              {IMAGE_PRESETS.map((preset) => (
                <option key={preset.url} value={preset.url}>
                  Preset: {preset.label}
                </option>
              ))}
              {!presetMatch && <option value="__custom__">Gambar kustom</option>}
            </select>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
              aria-label={`Unggah ${label}`}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              <Upload className="w-3.5 h-3.5" />
              Unggah Foto (maks. 600 KB)
            </button>
          </div>

          <input
            id={`${idPrefix}-url`}
            type="text"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              value.startsWith('data:')
                ? 'Foto lokal telah diunggah (isi tautan baru jika ingin mengganti)'
                : 'Atau tempel URL gambar (https://...)'
            }
            aria-label={`Tautan URL ${label}`}
            className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
