import React, { useState } from 'react';
import { 
  Ship, 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  Globe2, 
  Factory, 
  Phone,
  Mail,
  ChevronRight,
  Package,
  ShoppingBag,
  Box
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  description: string;
  specs: string[];
  image: string;
}

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: 'parboiled',
    name: 'Long Grain Parboiled Rice',
    description: 'Highly nutritious and double-polished, our parboiled rice is a staple for West African households, known for its non-sticky texture after cooking.',
    specs: ['Moisture: <14%', 'Broken: 5% Max', 'Grain Length: 6.0mm+'],
    image: '/parboiled.jpg'
  },
  {
    id: 'basmati',
    name: 'Traditional Basmati Rice',
    description: 'The "King of Rice," sourced directly from the foothills of the Himalayas. Features extra-long, slender grains that elongate up to 2.5x their length when cooked, with a distinctive nutty aroma.',
    specs: ['Purity: 95%', 'Average Length: 8.3mm', 'Aroma: Natural'],
    image: '/basmati.jpg'
  },
  {
    id: 'broken',
    name: 'White Broken Rice',
    description: 'A cost-effective, high-energy staple widely preferred in Benin and neighboring markets for traditional dishes and industrial use.',
    specs: ['Broken: 100%', 'Sortex Cleaned', 'Moisture: 13.5%'],
    image: '/broken.jpg'
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-32 items-center">
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Pinnaxa Logo" 
              className="h-25 w-37.5 object-contain"
              style={{ lineHeight: '24px' }}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent && !parent.querySelector('.logo-fallback')) {
                  const span = document.createElement('span');
                  span.className = 'logo-fallback text-3xl font-bold tracking-tight text-agro-green';
                  span.innerText = 'PINNAXA';
                  parent.appendChild(span);
                }
              }}
            />
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-sm font-medium hover:text-agro-green">About Us</a>
            <a href="#products" className="text-sm font-medium hover:text-agro-green">Products</a>
            <a href="#packaging" className="text-sm font-medium hover:text-agro-green">Packaging</a>
            <a href="#export" className="text-sm font-medium hover:text-agro-green">Export & Supply</a>
            <a href="#contact" className="btn-primary text-sm">Request a Quote</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-xl">
          <a href="#about" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>About Us</a>
          <a href="#products" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Products</a>
          <a href="#packaging" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Packaging</a>
          <a href="#export" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Export & Supply</a>
          <a href="#contact" className="btn-primary block text-center" onClick={() => setIsOpen(false)}>Request a Quote</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-[85vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
    
    <picture>
      {/* 1. If the screen is mobile size (max 768px), load the small image */}
      <source media="(max-width: 768px)" srcSet="/farmnew.jpg" />
      
      {/* 2. Otherwise (tablets and desktops), load the high-quality image */}
      <source media="(min-width: 769px)" srcSet="/farmnew.jpg" />
      <img 
        src="/farmnew.jpg" 
        alt="Rice field in India" 
        className="w-full h-full object-cover brightness-[0.4]"
        referrerPolicy="no-referrer"
      />
    </picture>

  </div>
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron/20 border border-saffron/30 text-saffron text-xs font-bold uppercase tracking-widest mb-6">
          <Globe2 className="w-4 h-4" /> Leading Rice & Agro Exporter
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Premium Indian Rice for <span className="text-saffron">Global Markets.</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed">
          Pinnaxa Industries is your trusted source for high-quality rice and agro-commodities. 
          From the finest Basmati to bulk Parboiled, we mill, pack, and export directly to you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="btn-saffron flex items-center justify-center gap-2 text-lg">
            Secure Your Shipment <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#products" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center">
            View Product Catalog
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const WhyAfrica = () => (
  <section id="about" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold text-agro-green uppercase tracking-[0.2em] mb-4">Why Partner With Us?</h2>
          <h3 className="text-4xl font-bold text-trade-navy mb-8 leading-tight">
            The Preferred Partner for Benin and West African Wholesalers
          </h3>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            We understand the unique demands of the African market. From the bustling markets of Cotonou to the distribution hubs of Porto-Novo, Pinnaxa provides the reliability and volume capacity needed to fuel your business growth.
          </p>
          <div className="space-y-6">
            {[
              { title: 'Direct Sourcing', desc: 'Eliminating middlemen by working directly with Indian farming cooperatives.' },
              { title: 'Logistics Mastery', desc: 'Expertise in Port of Cotonou clearance and West African inland transit.' },
              { title: 'Volume Capacity', desc: 'Capable of handling bulk shipments from 100MT to 10,000MT+ monthly.' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-agro-green/10 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="text-agro-green w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-trade-navy">{item.title}</h4>
                  <p className="text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="/godown.jpg" 
              alt="Rice field in India" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-trade-navy text-white p-8 rounded-xl shadow-xl max-w-xs">
            <p className="text-3xl font-bold text-saffron mb-2">15+</p>
            <p className="text-sm opacity-80 uppercase tracking-wider">Years of combined expertise in Indo-African agro trade.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Products = () => (
  <section id="products" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-agro-green uppercase tracking-[0.2em] mb-4">Our Catalog</h2>
        <h3 className="text-4xl font-bold text-trade-navy">Premium Agro-Commodities</h3>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
            <div className="h-64 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-trade-navy">{product.name}</h4>
                {product.id === 'basmati' && (
                  <span className="bg-saffron/10 text-saffron text-[10px] font-bold uppercase px-2 py-1 rounded border border-saffron/20">
                    Premium
                  </span>
                )}
              </div>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">{product.description}</p>
              <div className="space-y-2 mb-8">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-medium text-agro-green bg-agro-green/5 px-3 py-1.5 rounded-full w-fit">
                    <ChevronRight className="w-3 h-3" /> {spec}
                  </div>
                ))}
              </div>
              <button className="w-full py-3 border border-agro-green text-agro-green font-bold rounded-lg hover:bg-agro-green hover:text-white transition-all">
                Get Specifications
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-agro-green rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h4 className="text-2xl font-bold mb-2">Other Agro-Commodities</h4>
          <p className="opacity-80">We also supply high-grade Sugar, Maize, and Soya Meal tailored for African industrial needs.</p>
        </div>
        <button className="btn-saffron whitespace-nowrap">Inquire for Other Products</button>
      </div>
    </div>
  </section>
);

const Process = () => (
  <section className="py-24 bg-trade-navy text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-saffron uppercase tracking-[0.2em] mb-4">Our Workflow</h2>
        <h3 className="text-4xl font-bold">From Farm to Port: A Seamless Journey</h3>
      </div>
      <div className="grid md:grid-cols-3 gap-12 relative">
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0"></div>
        {[
          { icon: Factory, title: 'Direct Sourcing', desc: 'We source directly from verified Indian farmers, ensuring the freshest harvest and competitive pricing.' },
          { icon: ShieldCheck, title: 'Rigorous Quality Check', desc: 'Every batch undergoes SGS/Intertek inspection and multi-stage Sortex cleaning to meet international standards.' },
          { icon: Ship, title: 'Port Delivery', desc: 'Expert handling of documentation and shipping to the Port of Cotonou, ensuring on-time arrival.' }
        ].map((step, idx) => (
          <div key={idx} className="relative z-10 bg-trade-navy p-8 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-agro-green rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-all">
              <step.icon className="w-10 h-10 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-4">{step.title}</h4>
            <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Packaging = () => (
  <section id="packaging" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-agro-green uppercase tracking-[0.2em] mb-4">Custom Packaging</h2>
        <h3 className="text-4xl font-bold text-trade-navy">Tailored to Your Market Needs</h3>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
          We offer flexible packaging solutions in PP, Non-Woven, and Jute bags. We can customize the bags with your brand logo and design to meet local retail and wholesale demands.
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { size: '50 KG', desc: 'Ideal for wholesale and bulk distribution.', icon: Package, scale: 'scale-110' },
          { size: '25 KG', desc: 'Perfect for restaurants and large families.', icon: Package, scale: 'scale-100' },
          { size: '5 KG', desc: 'Standard retail size for supermarkets.', icon: ShoppingBag, scale: 'scale-90' },
          { size: '< 5 KG', desc: 'Custom retail pouches (1kg, 2kg).', icon: Box, scale: 'scale-75' }
        ].map((pkg, idx) => (
          <div key={idx} className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100 hover:border-agro-green transition-all group">
            <div className={`w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-agro-green group-hover:bg-agro-green group-hover:text-white transition-all`}>
              <pkg.icon className={`w-10 h-10 ${pkg.scale} transition-transform`} />
            </div>
            <h4 className="text-2xl font-bold text-trade-navy mb-2">{pkg.size}</h4>
            <p className="text-sm text-slate-500">{pkg.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Logistics = () => (
  <section id="export" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-agro-green text-white rounded-lg flex items-center justify-center">
                <Globe2 />
              </div>
              <div>
                <h4 className="font-bold text-xl">Global Export Network</h4>
                <p className="text-slate-500 text-sm">Seamless Supply Chain Management</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                <span className="font-medium">Origin: Indian Mills & Farms</span>
                <span className="text-xs font-bold text-agro-green bg-agro-green/10 px-2 py-1 rounded">SOURCING</span>
              </div>
              <div className="flex justify-center">
                <div className="w-0.5 h-8 bg-dashed border-l-2 border-dashed border-slate-300"></div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                <span className="font-medium">Destination: Africa, Middle East & Beyond</span>
                <span className="text-xs font-bold text-saffron bg-saffron/10 px-2 py-1 rounded">DELIVERY</span>
              </div>
            </div>
            <div className="mt-8 p-6 bg-agro-green/5 rounded-xl">
              <h5 className="font-bold text-agro-green mb-2">Export Assurance</h5>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-agro-green" /> SGS / Intertek Quality Certifications</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-agro-green" /> Phytosanitary & Fumigation compliance</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-agro-green" /> End-to-end container tracking</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-sm font-bold text-agro-green uppercase tracking-[0.2em] mb-4">Export & Supply</h2>
          <h3 className="text-4xl font-bold text-trade-navy mb-8">Delivering Quality Across Borders</h3>
          <p className="text-lg text-slate-600 mb-6">
            While we mill and process the finest agro-commodities, we also ensure they reach you safely. We handle the complexities of international trade so you can focus on your local market.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-sm">
              <p className="text-2xl font-bold text-agro-green mb-1">10,000+</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider">MT Monthly Capacity</p>
            </div>
            <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-sm">
              <p className="text-2xl font-bold text-agro-green mb-1">100%</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Export Compliance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    product: 'Long Grain Parboiled Rice',
    message: ''
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Sending request...' });

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: data.message });
        setFormData({
          fullName: '',
          companyName: '',
          email: '',
          product: 'Long Grain Parboiled Rice',
          message: ''
        });
      } else {
        setStatus({ type: 'error', message: data.message || 'Something went wrong.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to connect to the server.' });
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-5">
          <div className="lg:col-span-2 bg-agro-green p-12 text-white">
            <h3 className="text-3xl font-bold mb-8">Get a B2B Quote</h3>
            <p className="opacity-80 mb-12">Connect with our export strategists to discuss volume pricing, shipping schedules, and custom specifications.</p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs opacity-60 uppercase tracking-widest">Call Us</p>
                  <p className="font-bold">+91 9724225131</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs opacity-60 uppercase tracking-widest">Email Us</p>
                  <p className="font-bold">pinnaxa@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs opacity-60 uppercase tracking-widest">Headquarters</p>
                  <p className="font-bold">Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 p-12">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-trade-navy mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-agro-green focus:ring-1 focus:ring-agro-green outline-none transition-all" 
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-trade-navy mb-2">Company Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-agro-green focus:ring-1 focus:ring-agro-green outline-none transition-all" 
                    placeholder="Benin Trading Co."
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-trade-navy mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-agro-green focus:ring-1 focus:ring-agro-green outline-none transition-all" 
                  placeholder="john@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-trade-navy mb-2">Product of Interest</label>
                <select 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-agro-green focus:ring-1 focus:ring-agro-green outline-none transition-all"
                  value={formData.product}
                  onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                >
                  <option>Long Grain Parboiled Rice</option>
                  <option>Traditional Basmati Rice</option>
                  <option>White Broken Rice</option>
                  <option>Sipces / Cereals / Others</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-trade-navy mb-2">Message / Volume Requirements</label>
                <textarea 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-agro-green focus:ring-1 focus:ring-agro-green outline-none transition-all h-32" 
                  placeholder="Tell us about your monthly volume requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>
              
              {status.message && (
                <div className={`p-4 rounded-lg text-sm font-medium ${status.type === 'success' ? 'bg-green-50 text-green-700' : status.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                  {status.message}
                </div>
              )}

              <button 
                type="submit" 
                disabled={status.type === 'loading'}
                className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status.type === 'loading' ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-trade-navy text-white py-2.5 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center">
          <img 
            src="/logo.png" 
            alt="Pinnaxa Logo" 
            className="h-25 w-32.5 object-contain"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent && !parent.querySelector('.logo-fallback')) {
                const span = document.createElement('span');
                span.className = 'logo-fallback text-2xl font-bold tracking-tight text-white';
                span.innerText = 'PINNAXA';
                parent.appendChild(span);
              }
            }}
          />
        </div>
        <div className="flex gap-8 text-sm opacity-60">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Trade</a>
          <a href="#" className="hover:text-white">Certifications</a>
        </div>
        <p className="text-sm opacity-40">© 2026 Pinnaxa Industries Pvt Ltd. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhyAfrica />
      <Products />
      <Packaging />
      <Process />
      <Logistics />
      <Contact />
      <Footer />
    </div>
  );
}
