export default function PhotoUpload({ onFileSelect, uploadedImage }) {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-active');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-active');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-active');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      onFileSelect(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="photo-upload-section">
      <div className="upload-card">
        <h2 className="upload-title">Sube una Foto de tu Gato</h2>
        <p className="upload-subtitle">Arrastra o sube una foto de tu gato.</p>
        
        <div
          className="dropzone"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {!uploadedImage && (
            <div className="dropzone-content">
              <span className="upload-icon">⬆️</span>
              <p className="dropzone-text">Sube tu Foto</p>
            </div>
          )}
          {uploadedImage && (
            <div className="dropzone-preview">
              <img src={uploadedImage} alt="Preview" className="preview-image" />
            </div>
          )}
          <input
            type="file"
            id="file-input"
            className="file-input"
            accept="image/*"
            onChange={handleFileInput}
          />
        </div>

        <label htmlFor="file-input" className="select-file-btn">
          Seleccionar Archivo
        </label>
      </div>
    </div>
  );
}
