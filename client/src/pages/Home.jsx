import React, {useState} from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard';
import { useEffect } from 'react';
import './Home.css'

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:3000/products');
            setProducts(response.data);
        } catch (error) {
            setError('Error fetching products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() =>{
        handleFetchProducts();
    }, []);

  return (
    <div>
      {
        loading ? (
            <p>Loading...</p>
        ) : error ? (
            <p>{error}</p>
        ) : (
            <div className='products-container'>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        )}
    </div>
  )
}

export default Home
