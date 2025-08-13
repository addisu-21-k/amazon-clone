import React from 'react'
import { CategoryImage } from './CategoryInfo';
import CategoryCard from './CategoryCard';
import style from './Category.module.css';

function Category() {
  return (
    <div className={style.Category_Container}>
      {CategoryImage?.map((item) => {
        return (
          <CategoryCard
            key={item?.id || item?.name} 
            title={item?.title}
            name={item?.name}
            image={item?.image}
          />
        );
      })}
    </div>
  );
}

export default Category;
