import React from 'react'
import { Carousel } from 'react-responsive-carousel';
import { img } from './img/data'
import styles from './Carouseleffect.module.css'
import "react-responsive-carousel/lib/styles/carousel.min.css";

function Carouseleffect() {
  return (
    <div className={styles['carousel-wrapper']}>
      <Carousel autoPlay infiniteLoop showThumbs={false} showIndicators={false}>
        {img.map((imageItemLink, index) => (
          <img key={index} src={imageItemLink} alt={`slide-${index}`} />
        ))}
      </Carousel>
    </div>
  )
}

export default Carouseleffect;
