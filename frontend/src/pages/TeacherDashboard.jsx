import React, { useState } from 'react';
import axios from '../api/axios'; // Güncellendi: axios instance'ı kullanılıyor

const TeacherDashboard = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [ocrText, setOcrText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setOcrText('');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setError('Lütfen bir dosya seçin.');
      return;
    }

    const formData = new FormData();
    formData.append('attendanceImage', selectedFile);

    setLoading(true);
    setError('');

    try {
      // Düzeltildi: Yolun başındaki / kaldırıldı
      const response = await axios.post('attendance/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setOcrText(response.data.text);
    } catch (err) {
      setError('Dosya yüklenirken veya işlenirken bir hata oluştu.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Öğretmen Paneli</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="attendance-file" className="block text-gray-700 font-bold mb-2">
            Yoklama Kağıdı Yükle
          </label>
          <input
            type="file"
            id="attendance-file"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-blue-300"
        >
          {loading ? 'İşleniyor...' : 'Metni Çıkar'}
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </form>

      {ocrText && (
        <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-2">Çıkarılan Metin</h2>
          <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">{ocrText}</pre>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
