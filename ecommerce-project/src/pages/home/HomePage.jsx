import './HomePage.css'
import axios from 'axios'
import { Header } from '../../components/Header'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ProductsGrid } from './ProductsGrid'

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([])
    const [searchParams] = useSearchParams()
    const searchQuery = searchParams.get('search')

    useEffect(() => {
        const getHomeData = async () => {
            if (searchQuery) {
                const response = await axios.get(`/api/products?search=${searchQuery}`)
                setProducts(response.data)
            } else {
                const response = await axios.get('/api/products')
                setProducts(response.data)
            }
        }
        getHomeData();
    }, [searchQuery]);

    return (
        <>
            <title>Ecommerce Project</title>
            <Header cart={cart} />
            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}