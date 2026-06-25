import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    postalCode: '',
    country: ''
  });

  const finalTotal = location.state?.finalTotal || 0;

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await api.post('/orders', {
        shipping_address: address
      });
      setSuccess(true);
    } catch (error) {
      alert('Checkout failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-40 pb-32 bg-primary-50 flex items-center justify-center">
        <div className="bg-white max-w-lg w-full p-12 text-center shadow-premium border border-primary-900/5">
          <CheckCircle2 size={64} className="mx-auto mb-8 text-green-600" />
          <h1 className="text-4xl font-serif italic mb-4">Booking Confirmed.</h1>
          <p className="text-primary-800/60 font-light mb-8">
            Your artifacts have been secured and will be dispatched to your provided address shortly. A detailed receipt has been sent to your secure inbox.
          </p>
          <Link to="/" className="btn-gold block w-full text-center">
            Return to Archive
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32 bg-primary-50 min-h-screen">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <Link to="/cart" className="inline-flex items-center text-[10px] uppercase tracking-widest font-bold text-primary-800/60 hover:text-primary-900 mb-12 transition-colors">
          <ArrowLeft size={14} className="mr-2" /> Back to Cart
        </Link>
        
        <h1 className="text-5xl md:text-6xl font-serif italic mb-16 border-b border-primary-900/10 pb-8">Checkout.</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 border border-primary-900/5">
              <h2 className="text-2xl font-serif mb-8">Shipping Address</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-primary-800/60 font-bold mb-3">Full Name</label>
                  <input required type="text" name="fullName" value={address.fullName} onChange={handleChange} className="w-full bg-primary-50 border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-900 transition-all font-light" />
                </div>
                
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-primary-800/60 font-bold mb-3">Street Address</label>
                  <input required type="text" name="street" value={address.street} onChange={handleChange} className="w-full bg-primary-50 border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-900 transition-all font-light" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-primary-800/60 font-bold mb-3">City</label>
                    <input required type="text" name="city" value={address.city} onChange={handleChange} className="w-full bg-primary-50 border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-900 transition-all font-light" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-primary-800/60 font-bold mb-3">Postal Code</label>
                    <input required type="text" name="postalCode" value={address.postalCode} onChange={handleChange} className="w-full bg-primary-50 border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-900 transition-all font-light" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-primary-800/60 font-bold mb-3">Country</label>
                  <input required type="text" name="country" value={address.country} onChange={handleChange} className="w-full bg-primary-50 border-none px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-900 transition-all font-light" />
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-primary-900/5">
                <h2 className="text-2xl font-serif mb-8">Payment Method</h2>
                <div className="p-6 border border-primary-900/10 bg-primary-50 flex items-center justify-between opacity-50 cursor-not-allowed">
                  <div className="flex items-center space-x-4">
                    <ShieldCheck size={20} className="text-primary-900" />
                    <div>
                      <p className="text-sm font-bold">Secure Card Vault</p>
                      <p className="text-[10px] text-primary-800/60 uppercase tracking-widest mt-1">Stored securely on file</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">Default</span>
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full btn-gold py-6 text-[10px] tracking-[0.3em] mt-12">
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-primary-900 text-white p-10 lg:sticky lg:top-40">
              <h3 className="text-xl font-serif mb-8 pb-4 border-b border-white/20">Summary.</h3>
              <div className="space-y-6 mb-8 text-sm font-light text-white/60">
                <div className="flex justify-between">
                  <span>Total Amount</span>
                  <span className="text-white">${finalTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Dispatch</span>
                  <span className="text-white">Complimentary</span>
                </div>
              </div>
              <p className="text-[9px] uppercase tracking-widest text-white/40 leading-relaxed font-bold">
                By confirming your booking, you agree to our universal terms of service and our sustainable packaging initiatives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
