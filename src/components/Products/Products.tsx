import React from 'react';

import { Product } from '../../types';

import ProductItem from './ProductItem/ProductItem';

import './Products.css';

interface ProductsProps {
  products: Product[];
  onDeleteProduct: (id: string) => void;
}

const products = (props: ProductsProps) => (
  <section className="products">
    {props.products.map(p => (
      <ProductItem
        key={p._id}
        id={p._id}
        title={p.name}
        text={p.description}
        price={p.price}
        imageUrl={p.image}
        onDelete={props.onDeleteProduct}
      />
    ))}
  </section>
);

export default products;
