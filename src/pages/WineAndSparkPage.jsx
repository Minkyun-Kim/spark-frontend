import MainLayout from '../components/layout/MainLayout.jsx';

import wineIntro00 from '../assets/images/wine_and_spark_intro_00.jpeg';
import wineIntro01 from '../assets/images/wine_and_spark_intro_01.jpeg';
import wineIntro02 from '../assets/images/wine_and_spark_intro_02.png';
import wineIntro03 from '../assets/images/wine_and_spark_intro_03.png';
import wineIntro04 from '../assets/images/wine_and_spark_intro_04.png';
import wineIntro05 from '../assets/images/wine_and_spark_intro_05.png';

const wineImages = [wineIntro00, wineIntro01, wineIntro02, wineIntro03, wineIntro04, wineIntro05];

const WineAndSparkPage = () => {
  return (
    <MainLayout>
      <div className="mobile-image-stack">
        {wineImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Wine and Spark 소개 ${index + 1}`}
            className="mobile-image-stack__image"
          />
        ))}
      </div>
    </MainLayout>
  );
};

export default WineAndSparkPage;
