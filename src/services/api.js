import axios from 'axios'


const API = axios.create({ baseURL: 'https://fakestoreapi.com' })


export const fetchProducts = () => API.get('/products').then(r => r.data)
export const fetchProduct = (id) => API.get(`/products/${id}`).then(r => r.data)
