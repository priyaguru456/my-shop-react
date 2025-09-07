import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useCartStore from '../stores/useCartStore';

export default function Success() {
    const [searchParams] = useSearchParams();
    const clearCart = useCartStore(s => s.clearCart);

    useEffect(() => {
        clearCart(); // Clear global cart after successful payment
    }, [clearCart]);

    return (
        <div className="bg-white p-6 rounded shadow-sm text-center">
            <h2 className="text-2xl font-bold mb-2">Thank you — order received!</h2>
            <p className="text-gray-600">Your payment was successful. We emailed you a receipt.</p>
        </div>
    );
}
