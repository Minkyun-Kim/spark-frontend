import MainLayout from '../components/layout/MainLayout.jsx';

import loveIntro01 from '../assets/images/love_and_spark_intro_01.png';
import loveIntro02 from '../assets/images/love_and_spark_intro_02.png';
import loveIntro03 from '../assets/images/love_and_spark_intro_03.png';
import loveIntro04 from '../assets/images/love_and_spark_intro_04.png';
import loveIntro05 from '../assets/images/love_and_spark_intro_05.png';
import loveIntro06 from '../assets/images/love_and_spark_intro_06.png';
import loveIntro07 from '../assets/images/love_and_spark_intro_07.png';
import loveIntro08 from '../assets/images/love_and_spark_intro_08.png';
import loveIntro09 from '../assets/images/love_and_spark_intro_09.png';
import loveIntro10 from '../assets/images/love_and_spark_intro_10.png';
import loveIntro11 from '../assets/images/love_and_spark_intro_11.png';
import loveIntro12 from '../assets/images/love_and_spark_intro_12.png';

const loveImages = [
  loveIntro01,
  loveIntro02,
  loveIntro03,
  loveIntro04,
  loveIntro05,
  loveIntro06,
  loveIntro07,
  loveIntro08,
  loveIntro09,
  loveIntro10,
  loveIntro11,
  loveIntro12,
];

const LoveAndSparkPage = () => {
  return (
    <MainLayout>
      <div className="mobile-image-stack">
        {loveImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Love and Spark 소개 ${index + 1}`}
            className="mobile-image-stack__image"
          />
        ))}
      </div>
    </MainLayout>
  );
};

export default LoveAndSparkPage;
