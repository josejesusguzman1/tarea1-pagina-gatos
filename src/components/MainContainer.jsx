import { useState } from 'react';
import { catsData } from '../data/catsData';
import PhotoUpload from './PhotoUpload';
import AnalyzeButton from './AnalyzeButton';
import CatBreedCard from './CatBreedCard';
import SpecificCare from './SpecificCare';
import OriginHistory from './OriginHistory';
import FunFacts from './FunFacts';
import CatBreedSelector from './CatBreedSelector';

export default function MainContainer() {
  // Default: mostrar el Siamés (ID 1)
  const [currentCatId, setCurrentCatId] = useState(1);
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  // Obtener el gato actual del array de datos
  const currentCat = catsData.find((cat) => cat.id === currentCatId);

  // Función para analizar foto (siempre muestra el Siamés con la imagen del usuario)
  const handleAnalyzePhoto = () => {
    if (uploadedImage) {
      setPhotoUploaded(true);
      setCurrentCatId(1); // Siempre el Siamés
    }
  };

  // Función para seleccionar una raza diferente (para el selector futuro)
  const handleSelectCat = (catId) => {
    setCurrentCatId(catId);
  };

  // Función para capturar archivo del usuario
  const handleFileSelect = (imageData) => {
    setUploadedImage(imageData);
  };

  return (
    <main className="main-container">
      {/* Sección de Carga de Foto */}
      <PhotoUpload onFileSelect={handleFileSelect} uploadedImage={uploadedImage} />
      <AnalyzeButton onAnalyze={handleAnalyzePhoto} />

      {/* Secciones de Información (dinámicas) */}
      {photoUploaded && (
        <>
          <CatBreedCard cat={currentCat} userImage={uploadedImage} />
          <SpecificCare cat={currentCat} />
          <OriginHistory cat={currentCat} />
          <FunFacts cat={currentCat} />
          
          {/* Selector de razas - INACTIVO POR AHORA */}
          {/* Descomenta la siguiente línea para activar el selector de múltiples razas */}
          {/* <CatBreedSelector
            cats={catsData}
            currentCatId={currentCatId}
            onSelectCat={handleSelectCat}
          /> */}
        </>
      )}
    </main>
  );
}
