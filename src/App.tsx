import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  User, 
  ArrowLeft, 
  X, 
  Plus, 
  Minus, 
  ChevronDown, 
  ArrowRight,
  Search,
  Check,
  Trash2
} from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, View } from './types';

// --- Components ---

const Header = ({ 
  onViewChange, 
  cartCount, 
  onOpenCart 
}: { 
  onViewChange: (v: View) => void, 
  cartCount: number,
  onOpenCart: () => void 
}) => (
  <header className="fixed top-0 w-full z-50 bg-surface clinical-border-b h-16 px-6 md:px-10 flex justify-between items-center">
    <div className="flex items-center gap-4">
      <button 
        onClick={() => onViewChange('home')}
        className="text-primary font-bold text-lg tracking-[0.1em] uppercase hover:opacity-80 transition-opacity"
      >
        TETE_FARM
      </button>
    </div>
    
    <nav className="hidden md:flex items-center gap-10">
      {['SHOP', 'THE FARM', 'COLLECTIONS', 'JOURNAL'].map((item) => (
        <button 
          key={item}
          onClick={() => item === 'SHOP' && onViewChange('shop')}
          className="text-technical text-ink-muted hover:text-ink transition-colors"
        >
          {item}
        </button>
      ))}
    </nav>

    <div className="flex items-center gap-6">
      <button className="text-ink hover:text-primary transition-colors">
        <Search size={20} strokeWidth={1.5} />
      </button>
      <button 
        onClick={onOpenCart}
        className="text-ink hover:text-primary transition-colors relative"
      >
        <ShoppingBag size={20} strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
      <button className="text-ink hover:text-primary transition-colors">
        <User size={20} strokeWidth={1.5} />
      </button>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-surface-low clinical-border-t py-16 px-6 md:px-10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
      <div>
        <h2 className="font-bold text-xl tracking-wider uppercase mb-2">TETE_FARM</h2>
        <p className="text-technical text-ink-muted">Experimental Botany & Clinical Apothecary</p>
      </div>
      
      <div className="flex flex-wrap gap-x-12 gap-y-4">
        {['PRIVACY PROTOCOL', 'TERMS OF SERVICE', 'TECHNICAL SPECIFICATIONS', 'SHIPPING LOG'].map(item => (
          <button key={item} className="text-technical text-ink-muted hover:text-ink transition-colors">
            {item}
          </button>
        ))}
      </div>
      
      <div className="text-technical text-ink-muted text-right">
        © 2024 TETE_FARM BOTANICAL LABORATORY.<br />ALL RIGHTS RESERVED.
      </div>
    </div>
  </footer>
);

const Marquee = () => (
  <div className="w-full bg-surface clinical-border-b py-3 overflow-hidden">
    <div className="flex whitespace-nowrap animate-marquee">
      {[...Array(4)].map((_, i) => (
        <span key={i} className="text-technical text-ink px-8">
          100% ORGANIC CERTIFIED • JEJU ISLAND ORIGIN • CLINICAL BOTANICALS • SUSTAINABLE HARVEST • SMALL BATCH PRODUCTION • 
        </span>
      ))}
    </div>
  </div>
);

const ProductCard = ({ product, onClick }: { product: Product, onClick: () => void, key?: React.Key }) => (
  <div 
    onClick={onClick}
    className="group relative flex flex-col clinical-border-r clinical-border-b bg-surface h-[450px] cursor-pointer overflow-hidden"
  >
    <div className="absolute top-4 left-4 z-10">
      <span className="text-technical text-ink-muted">{product.sku}</span>
    </div>
    <div className="absolute top-4 right-4 z-10">
      <span className="text-technical text-ink">{product.size.split(' / ')[0]}</span>
    </div>
    
    <div className="flex-1 flex items-center justify-center p-12 relative">
      <img 
        src={product.image} 
        alt={product.name}
        className="max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
        referrerPolicy="no-referrer"
      />
    </div>
    
    <div className="p-6 bg-surface z-10">
      <h3 className="font-bold text-lg tracking-tight mb-1">{product.name}</h3>
      <p className="text-sm text-ink-muted mb-4">{product.subtitle}</p>
      <p className="text-sm font-bold">₩{product.price.toLocaleString()}</p>
    </div>
    
    <div className="absolute bottom-0 left-0 w-full bg-primary text-white text-center py-4 text-technical transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
      상세 보기
    </div>
  </div>
);

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  onCheckout
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  items: CartItem[],
  onUpdateQuantity: (id: string, delta: number) => void,
  onRemove: (id: string) => void,
  onCheckout: () => void
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-[400px] bg-surface z-[70] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 clinical-border-b">
              <h2 className="text-sm font-bold uppercase tracking-widest">당신의 아포테카리</h2>
              <button onClick={onClose} className="text-ink-muted hover:text-ink transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-ink-muted">
                  <ShoppingBag size={48} strokeWidth={1} className="mb-4 opacity-20" />
                  <p className="text-technical">장바구니가 비어 있습니다</p>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 pb-6 clinical-border-b">
                    <div className="w-20 h-24 bg-surface-low clinical-border overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-sm font-bold uppercase leading-tight">{item.name}</h3>
                          <button onClick={() => onRemove(item.id)} className="text-ink-muted hover:text-error transition-colors">
                            <Trash2 size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-[10px] text-ink-muted mt-1">{item.sku} / {item.size.split(' / ')[0]}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center clinical-border rounded-sm">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 text-ink-muted hover:text-ink"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 text-ink-muted hover:text-ink"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-sm font-bold">₩{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="p-6 bg-surface-low clinical-border-t space-y-6">
              <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
                <span>소계</span>
                <span>₩{subtotal.toLocaleString()}</span>
              </div>
              <p className="text-[10px] text-ink-muted text-center uppercase">배송비 및 세금은 결제 시 계산됩니다</p>
              <button 
                disabled={items.length === 0}
                onClick={onCheckout}
                className="w-full bg-primary hover:bg-primary/90 disabled:bg-ink-muted text-white py-4 text-sm font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 group"
              >
                결제하기
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Views ---

const HomeView = ({ onProductClick }: { onProductClick: (p: Product) => void }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhZeexGT4Qm77W5eTB__EVd6aDbSTepkj8aRsECLX6GTBDL6vNVqO8hRuIbNv6H0__z6UicxbrvKDT7TcwshKX1TJh5l3_YavuAogkqX6PrwiLOe7SujEs3eH1bk3eymzGvxsv9lZzVo9sFVmvpKG8az5uhlJlKIl_6pf0ojSMgOYlGd_cZKrb8GjUmd3sJvAgq1f_ovgd9V_kvlA5KyBpaS67NyHYHhAqkMi1gn4wWg17h2fWZ8GrSbmMRWZcPkQJrHKZKxw0r7A",
      title: "자생의 힘, 제주 로즈마리 팜",
      subtitle: "임상적 정밀함과 제주의 유기적인 생명력이 만나는 곳"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPbruZslz5UOVLAeQXjix7J33c8GxTmc8IOi_9OwH9tTgatWuG8R-j_ZZUjwPl-xl7lbTan3p9ivG98gfdgJ7AsduKwWP6llb8OROaLYzmgkR5YYDF_pVztFiyqI2X9qtysUxtrV1So3zd6BsEkuVc9IrvD1dGiYacvokQFW3cmDY1EwKS9L1Qeh_nqWzwiZz7War2NdtioLBE3qJy-UkthV04heaVV-y8HAZBjgDycjhvjXlMqnlwwBQTAW1moB_Zq-4a0LsxatQ",
      title: "순수한 생명력의 추출",
      subtitle: "수확 후 24시간 이내의 저온 수증기 증류법"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[600px] overflow-hidden bg-ink">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img 
              src={slides[currentSlide].image} 
              alt="Hero" 
              className="w-full h-full object-cover grayscale brightness-75"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-technical text-white mb-6 tracking-[0.4em]"
          >
            TETE_FARM JEJU LABORATORY
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-7xl font-extrabold text-white tracking-tighter leading-none mb-8 max-w-4xl"
          >
            {slides[currentSlide].title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/80 text-lg max-w-xl"
          >
            {slides[currentSlide].subtitle}
          </motion.p>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1 transition-all duration-500 ${currentSlide === i ? 'w-12 bg-primary' : 'w-6 bg-white/30'}`}
            />
          ))}
        </div>
      </section>

      <Marquee />

      {/* Core Formulations */}
      <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 clinical-border-b pb-6">
          <h2 className="text-3xl font-bold tracking-tight uppercase">Core Formulations</h2>
          <button className="text-technical text-primary hover:text-ink transition-colors">전체 디렉토리 보기</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 clinical-border bg-surface-high gap-px overflow-hidden">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
          ))}
        </div>
      </section>
    </div>
  );
};

const ProductDetailView = ({ 
  product, 
  onAddToCart, 
  onBack 
}: { 
  product: Product, 
  onAddToCart: (p: Product) => void,
  onBack: () => void 
}) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pt-16 min-h-screen flex flex-col lg:flex-row">
      {/* Left: Image */}
      <section className="w-full lg:w-1/2 bg-surface-low clinical-border-r flex items-center justify-center p-12 lg:p-24 relative">
        <button 
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center gap-2 text-technical hover:text-primary transition-colors"
        >
          <ArrowLeft size={16} />
          <span>BACK TO SHOP</span>
        </button>
        
        <div className="max-w-[600px] w-full aspect-[3/4] relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover grayscale clinical-border shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm clinical-border px-3 py-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest">JEJU ORIGIN</span>
          </div>
        </div>
      </section>

      {/* Right: Info */}
      <section className="w-full lg:w-1/2 bg-surface p-8 md:p-16 lg:p-24 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="px-2 py-1 clinical-border text-technical text-ink-muted">SKU: {product.sku}</span>
          <span className="px-2 py-1 clinical-border text-technical text-ink-muted">{product.size}</span>
          {product.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-surface-low text-technical font-bold">{tag}</span>
          ))}
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-none mb-6">{product.name}</h1>
        <p className="text-2xl font-light mb-12">₩{product.price.toLocaleString()}</p>
        
        <div className="prose prose-sm text-ink mb-16 leading-relaxed">
          <p>{product.description}</p>
        </div>

        <div className="space-y-px bg-surface-high clinical-border mb-24">
          {['상세 성분 분석', '사용 가이드', '추출 방식'].map(title => (
            <div key={title} className="bg-surface p-6 flex justify-between items-center cursor-pointer hover:bg-surface-low transition-colors">
              <h3 className="text-sm font-bold uppercase tracking-widest">{title}</h3>
              <ChevronDown size={18} className="text-ink-muted" />
            </div>
          ))}
        </div>

        <div className="mt-auto">
          <button 
            onClick={handleAdd}
            className={`w-full py-5 text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 ${
              isAdded ? 'bg-ink text-white' : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            {isAdded ? (
              <>
                <Check size={18} />
                <span>포뮬러 추가됨</span>
              </>
            ) : (
              <>
                <span>아포테카리에 담기</span>
                <span className="w-1 h-1 rounded-full bg-white/50" />
                <span>₩{product.price.toLocaleString()}</span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
};

const CheckoutView = ({ 
  cart, 
  onBack 
}: { 
  cart: CartItem[], 
  onBack: () => void 
}) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 3000;
  const total = subtotal + shipping;

  return (
    <div className="pt-16 min-h-screen flex flex-col lg:flex-row">
      {/* Left: Forms */}
      <section className="flex-1 clinical-border-r p-8 md:p-16 lg:p-24">
        <button onClick={onBack} className="flex items-center gap-2 text-technical hover:text-primary mb-12">
          <ArrowLeft size={16} />
          <span>RETURN TO CART</span>
        </button>

        <div className="max-w-2xl">
          <span className="text-technical text-primary font-bold">SECURE CHECKOUT</span>
          <h1 className="text-5xl font-bold tracking-tighter mt-4 mb-16 uppercase">결제 진행</h1>

          <div className="space-y-16">
            {/* Step 01 */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="bg-ink text-white text-xs font-bold px-2 py-1">01</span>
                <h2 className="text-xl font-bold uppercase tracking-tight">배송 정보</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-surface-high clinical-border">
                <div className="bg-white p-4">
                  <label className="text-technical text-ink-muted block mb-1">성함</label>
                  <input type="text" className="w-full border-none p-0 focus:ring-0 text-lg font-medium" placeholder="홍길동" />
                </div>
                <div className="bg-white p-4">
                  <label className="text-technical text-ink-muted block mb-1">연락처</label>
                  <input type="tel" className="w-full border-none p-0 focus:ring-0 text-lg font-medium" placeholder="010-0000-0000" />
                </div>
                <div className="bg-white p-4 md:col-span-2">
                  <label className="text-technical text-ink-muted block mb-1">배송 주소</label>
                  <input type="text" className="w-full border-none p-0 focus:ring-0 text-lg font-medium" placeholder="서울특별시 강남구..." />
                </div>
              </div>
            </div>

            {/* Step 02 */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="bg-ink text-white text-xs font-bold px-2 py-1">02</span>
                <h2 className="text-xl font-bold uppercase tracking-tight">배송 방식</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 clinical-border bg-surface-low flex justify-between items-start cursor-pointer border-primary">
                  <div>
                    <p className="text-technical font-bold">STANDARD</p>
                    <p className="text-sm text-ink-muted mt-1">3-5 영업일 소요</p>
                  </div>
                  <p className="font-bold">₩3,000</p>
                </div>
                <div className="p-6 clinical-border bg-white flex justify-between items-start cursor-pointer opacity-50">
                  <div>
                    <p className="text-technical font-bold">EXPRESS</p>
                    <p className="text-sm text-ink-muted mt-1">익일 도착 보장</p>
                  </div>
                  <p className="font-bold">₩6,000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right: Summary */}
      <section className="w-full lg:w-[480px] bg-white p-8 md:p-12 lg:p-16">
        <div className="sticky top-24 space-y-12">
          <h2 className="text-xl font-bold uppercase tracking-tight clinical-border-b pb-4">주문 요약</h2>
          
          <div className="space-y-8">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-24 bg-surface-low clinical-border p-2 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <p className="text-technical text-primary font-bold">{item.category}</p>
                    <h3 className="text-sm font-bold leading-tight mt-1">{item.name}</h3>
                    <p className="text-xs text-ink-muted">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold">₩{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-8 clinical-border-t">
            <div className="flex justify-between text-sm">
              <span className="text-ink-muted uppercase tracking-widest">SUBTOTAL</span>
              <span className="font-bold">₩{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-ink-muted uppercase tracking-widest">SHIPPING</span>
              <span className="font-bold">₩{shipping.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-4 clinical-border-t border-ink">
              <span className="text-lg font-bold uppercase tracking-tighter">TOTAL AMOUNT</span>
              <span className="text-2xl font-black">₩{total.toLocaleString()}</span>
            </div>
          </div>

          <button className="w-full py-6 bg-ink text-white text-sm font-bold uppercase tracking-[0.3em] hover:bg-primary transition-colors duration-300">
            PAY ₩{total.toLocaleString()}
          </button>
          <p className="text-[10px] text-center text-ink-muted uppercase tracking-widest">
            SECURE ENCRYPTED TRANSACTION MANAGED BY TETE_FARM LABORATORY
          </p>
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setView('checkout');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onViewChange={setView} 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomeView onProductClick={handleProductClick} />
            </motion.div>
          )}
          
          {view === 'shop' && (
            <motion.div 
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32 px-6 md:px-10 max-w-7xl mx-auto pb-24"
            >
              <div className="flex flex-col md:flex-row gap-12">
                <aside className="w-full md:w-1/4 space-y-12">
                  <div>
                    <p className="text-technical text-ink-muted mb-2">INDEX</p>
                    <h2 className="text-2xl font-bold">CATEGORY</h2>
                  </div>
                  <nav className="flex flex-col gap-4">
                    {CATEGORIES.map((cat, i) => (
                      <button key={cat} className={`text-left py-2 clinical-border-b flex items-center gap-4 group`}>
                        <span className="text-technical text-ink-muted group-hover:text-primary transition-colors">0{i + 1}.</span>
                        <span className="text-sm font-bold uppercase tracking-widest">{cat}</span>
                      </button>
                    ))}
                  </nav>
                </aside>
                
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-8 clinical-border-b pb-4">
                    <span className="text-technical text-ink-muted">{PRODUCTS.length} FORMULAS FOUND</span>
                    <button className="text-technical flex items-center gap-2">
                      SORT BY: CONCENTRATION <ChevronDown size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 clinical-border bg-surface-high gap-px overflow-hidden">
                    {PRODUCTS.map(product => (
                      <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product)} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'product' && selectedProduct && (
            <motion.div 
              key="product"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProductDetailView 
                product={selectedProduct} 
                onAddToCart={addToCart}
                onBack={() => setView('shop')}
              />
            </motion.div>
          )}

          {view === 'checkout' && (
            <motion.div 
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CheckoutView cart={cart} onBack={() => setView('shop')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <Footer />
    </div>
  );
}
