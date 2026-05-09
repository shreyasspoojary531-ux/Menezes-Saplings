import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ChevronDown,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Sprout,
  Trash2,
  X
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

const LOGO_SRC = '/menezes-logo.jpeg';

const productGroups = [
  {
    type: 'Arecanut',
    title: 'Arecanut Breeds',
    accent: 'from-[#f7f0d9] via-[#edf6df] to-[#dcebc9]',
    description: 'Resilient, farm-ready arecanut saplings grown for healthy establishment.',
    products: [
      'Magala',
      'Dashamangala',
      'Local',
      'Vitla',
      'Mohitnagar',
      'Intermangala',
      'Sirimangala',
      'Saigan',
      'Ratnagiri'
    ]
  },
  {
    type: 'Coconut',
    title: 'Coconut Breeds',
    accent: 'from-[#fff8e5] via-[#eef5dc] to-[#d4e6bd]',
    description: 'Carefully nurtured coconut saplings selected for farms, gardens, and groves.',
    products: ['Local', 'Gendali', 'Seethali', 'Highbreed']
  }
];

const aboutBlocks = [
  'Menezes Saplings is a small plant nursery that has been operating successfully for the past one year. It specializes in providing high-quality agricultural saplings, mainly focusing on coconut and arecanut plants. The nursery aims to support farmers and garden enthusiasts by offering healthy and well-grown saplings at affordable prices.',
  'The nursery deals in two main types of saplings: coconut saplings and arecanut saplings. These plants are widely used in farming due to their economic value and demand in the market. Coconut trees are known for their multiple uses such as food, oil, and fiber, while arecanut is an important commercial crop in many parts of India.',
  'Menezes Saplings ensures that all plants are carefully nurtured and maintained to promote healthy growth. Proper care, watering, and soil management techniques are followed to ensure the best quality saplings for customers.',
  'The pricing of saplings is reasonable and suitable for farmers. Arecanut saplings are priced between ₹30 to ₹50, making them affordable for bulk purchase. Coconut saplings are priced between ₹300 to ₹600, depending on their variety and growth stage.',
  'In conclusion, Menezes Saplings plays an important role in supporting agriculture by providing quality planting materials. With its dedication and affordable pricing, it has become a reliable choice for customers within a short period of one year.'
];

const reveal = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
  }
};

function LogoMark({ size = 'h-14 w-14', hero = false }) {
  return (
    <span className={`logo-cutout ${size} ${hero ? 'logo-hero' : ''}`} aria-label="Menezes Saplings">
      <img src={LOGO_SRC} alt="Menezes Saplings logo" />
    </span>
  );
}

function PremiumButton({ children, className = '', onClick, icon }) {
  return (
    <motion.button
      className={`premium-button ${className}`}
      whileHover={{ y: -3, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      <span className="button-shine" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        {icon}
      </span>
    </motion.button>
  );
}

function Navbar({ count, cartPulse, onCartOpen, navigate, page }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    ['Home', '/', 'home'],
    ['Shop', '/shop', 'shop'],
    ['About', '/', 'about']
  ];

  return (
    <motion.header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'px-3 pt-3' : 'px-3 pt-4 sm:px-6'
      }`}
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full transition-all duration-500 ${
          scrolled || page === '/shop'
            ? 'border border-white/60 bg-cream/72 px-3 py-2 shadow-botanical backdrop-blur-xl'
            : 'border border-transparent bg-transparent px-1 py-1'
        }`}
      >
        <button
          className="flex min-w-0 items-center gap-2 rounded-full pr-2 text-left"
          onClick={() => navigate('/', 'home')}
        >
          <LogoMark size="h-11 w-11 sm:h-12 sm:w-12" />
          <span className="hidden text-sm font-semibold tracking-[0.18em] text-forest sm:block">
            MENEZES
          </span>
        </button>

        <div className="nav-pill">
          {navItems.map(([label, path, target]) => (
            <button
              key={label}
              onClick={() => navigate(path, target)}
            >
              {label}
            </button>
          ))}
        </div>

        <motion.button
          aria-label="Open cart"
          className={`cart-button ${cartPulse ? 'cart-bounce cart-glow' : ''}`}
          onClick={onCartOpen}
          whileTap={{ scale: 0.92 }}
        >
          <ShoppingBag size={21} />
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                className="cart-badge"
                initial={{ scale: 0.35, y: 8, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.35, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 480, damping: 18 }}
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>
    </motion.header>
  );
}

function Hero({ navigate }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 620], [0, 86]);
  const logoY = useTransform(scrollY, [0, 460], [0, -28]);

  return (
    <section id="home" className="hero-section">
      <motion.div className="hero-bg" style={{ y }} />
      <div className="hero-veils" />
      <div className="leaf-particles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, index) => (
          <span key={index} style={{ '--i': index }} />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[92svh] w-full max-w-6xl flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:min-h-screen">
        <motion.div
          style={{ y: logoY }}
          initial={{ opacity: 0, scale: 0.86, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hero-logo-shell"
        >
          <LogoMark size="h-48 w-48 sm:h-64 sm:w-64 md:h-72 md:w-72" hero />
        </motion.div>

        <motion.p
          className="mt-7 max-w-xl text-balance text-[1.05rem] font-medium leading-7 text-[#f8f5e8] drop-shadow-md sm:text-xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
        >
          Premium Agricultural Saplings for Farmers & Nature Lovers
        </motion.p>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.7 }}
        >
          <PremiumButton onClick={() => navigate('/shop', 'shop')} icon={<ChevronDown size={18} />}>
            Go To Shop
          </PremiumButton>
        </motion.div>
      </div>
    </section>
  );
}

function About({ navigate }) {
  return (
    <section id="about" className="section-band relative overflow-hidden bg-cream">
      <div className="earth-divider" />
      <span className="decor-leaf decor-leaf-left" aria-hidden="true">
        <Leaf />
      </span>
      <span className="decor-leaf decor-leaf-right" aria-hidden="true">
        <Sprout />
      </span>

      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <span className="eyebrow">Rooted in Care</span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest sm:text-6xl">
            Menezes Saplings
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#516451] sm:text-lg">
            A calm, careful nursery experience for agricultural growers who value strong roots,
            steady growth, and honest pricing.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:mt-20">
          {aboutBlocks.map((text, index) => (
            <motion.article
              key={text}
              className={`about-row ${index % 2 ? 'sm:ml-auto' : ''}`}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.24 }}
            >
              <span className="about-index">{String(index + 1).padStart(2, '0')}</span>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-14 flex justify-center"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
        >
          <PremiumButton onClick={() => navigate('/shop', 'shop')} icon={<ChevronDown size={18} />}>
            Go To Shop
          </PremiumButton>
        </motion.div>
      </div>
    </section>
  );
}

function QuantitySelector({ value, setValue }) {
  return (
    <div className="quantity-shell" aria-label="Quantity selector">
      <motion.button
        aria-label="Decrease quantity"
        whileTap={{ scale: 0.88 }}
        onClick={() => setValue(Math.max(1, value - 1))}
      >
        <Minus size={16} />
      </motion.button>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: -10, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 10, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <motion.button aria-label="Increase quantity" whileTap={{ scale: 0.88 }} onClick={() => setValue(value + 1)}>
        <Plus size={16} />
      </motion.button>
    </div>
  );
}

function ProductCard({ name, type, accent, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState(false);

  const add = () => {
    onAdd({ name, type, quantity, price: 0 });
    setFeedback(true);
    window.setTimeout(() => setFeedback(false), 700);
  };

  return (
    <motion.article
      className={`product-card bg-gradient-to-br ${accent} ${feedback ? 'product-added' : ''}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <div className="product-orbit" />
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="product-type">{type}</span>
            <h3>{name}</h3>
          </div>
          <span className="product-price">₹0</span>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <QuantitySelector value={quantity} setValue={setQuantity} />
          <motion.button className="add-button" whileTap={{ scale: 0.96 }} onClick={add}>
            Add To Cart
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.span
            className="success-float"
            initial={{ opacity: 0, y: 10, scale: 0.86 }}
            animate={{ opacity: 1, y: -18, scale: 1 }}
            exit={{ opacity: 0, y: -34, scale: 0.9 }}
          >
            Added
          </motion.span>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function Shop({ onAdd, standalone = false }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredGroups =
    activeFilter === 'All' ? productGroups : productGroups.filter((group) => group.type === activeFilter);

  return (
    <section id="shop" className="section-band shop-band relative overflow-hidden">
      <div className={`mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28 ${standalone ? 'pt-32 sm:pt-40' : 'pt-20 sm:pt-28'}`}>
        <motion.div
          className="max-w-3xl"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <span className="eyebrow">Freshly Grown</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest sm:text-6xl">
            Shop Saplings
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#536554] sm:text-lg">
            Choose coconut and arecanut breeds, set the quantity, and place a quick nursery order.
          </p>
        </motion.div>

        <motion.div
          className="filter-bar"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          role="tablist"
          aria-label="Filter sapling categories"
        >
          {['All', 'Arecanut', 'Coconut'].map((filter) => (
            <motion.button
              key={filter}
              className={activeFilter === filter ? 'active' : ''}
              onClick={() => setActiveFilter(filter)}
              whileTap={{ scale: 0.96 }}
              role="tab"
              aria-selected={activeFilter === filter}
            >
              {filter === 'All' ? 'All Saplings' : `${filter}s`}
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-12 space-y-16">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group) => (
            <motion.div
              key={group.title}
              layout
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="category-heading"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <div>
                  <span>{group.type} Collection</span>
                  <h3>{group.title}</h3>
                </div>
                <p>{group.description}</p>
              </motion.div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.products.map((product) => (
                  <ProductCard
                    key={`${group.type}-${product}`}
                    name={product}
                    type={group.type}
                    accent={group.accent}
                    onAdd={onAdd}
                  />
                ))}
              </div>
            </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="toast"
          initial={{ opacity: 0, y: 34, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 340, damping: 28 }}
        >
          <Leaf size={17} />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CartDrawer({ open, items, onClose, onQuantity, onRemove, onOrder }) {
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Close cart overlay"
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ y: '105%', x: 0, opacity: 0.7 }}
            animate={{ y: 0, x: 0, opacity: 1 }}
            exit={{ y: '105%', opacity: 0.7 }}
            transition={{ type: 'spring', stiffness: 210, damping: 28 }}
          >
            <div className="cart-handle" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow">Nursery Basket</span>
                <h2 className="mt-2 font-display text-3xl font-semibold text-forest">Your Cart</h2>
              </div>
              <motion.button className="icon-button" aria-label="Close cart" whileTap={{ scale: 0.9 }} onClick={onClose}>
                <X size={19} />
              </motion.button>
            </div>

            <div className="mt-6 max-h-[50vh] space-y-3 overflow-y-auto pr-1 sm:max-h-[58vh]">
              {items.length === 0 ? (
                <div className="empty-cart">
                  <Sprout size={34} />
                  <p>Your cart is waiting for its first sapling.</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    className="cart-line"
                    key={`${item.type}-${item.name}`}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                  >
                    <div className="min-w-0">
                      <h3>{item.name}</h3>
                      <p>
                        {item.type} sapling • ₹{item.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <QuantitySelector
                        value={item.quantity}
                        setValue={(next) => onQuantity(item.name, item.type, next)}
                      />
                      <motion.button
                        className="remove-button"
                        aria-label={`Remove ${item.name}`}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onRemove(item.name, item.type)}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="cart-total">
              <span>Total Amount</span>
              <strong>₹{total}</strong>
            </div>

            <PremiumButton className="mt-5 w-full" onClick={onOrder}>
              Place Order
            </PremiumButton>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function SuccessModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="success-modal-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="success-modal"
            initial={{ scale: 0.86, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          >
            <div className="nature-confetti" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, index) => {
                const angle = (index / 18) * Math.PI * 2;
                const radiusX = 92 + (index % 4) * 14;
                const radiusY = 58 + (index % 5) * 9;
                return (
                  <span
                    key={index}
                    style={{
                      '--angle': `${Math.round((angle * 180) / Math.PI)}deg`,
                      '--tx': `${Math.cos(angle) * radiusX}px`,
                      '--ty': `${Math.sin(angle) * radiusY}px`
                    }}
                  />
                );
              })}
            </div>
            <div className="success-emblem">
              <Leaf size={30} />
            </div>
            <h2>Order Placed Successfully</h2>
            <p>Menezes Saplings will keep your selected saplings ready with care.</p>
            <PremiumButton className="mt-6 px-8" onClick={onClose}>
              Done
            </PremiumButton>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="bg-[#102f23] px-5 py-10 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark size="h-12 w-12" />
          <div>
            <h2 className="font-display text-2xl font-semibold">Menezes Saplings</h2>
            <p className="text-sm text-[#d9e5cf]">Freshly grown, carefully nurtured.</p>
          </div>
        </div>
        <div className="flex gap-4 text-sm text-[#d9e5cf]">
          {['Home', 'Shop', 'About'].map((label) => (
            <button
              key={label}
              className="footer-link"
              onClick={() => navigate(label === 'Shop' ? '/shop' : '/', label.toLowerCase())}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState(() => (window.location.pathname === '/shop' ? '/shop' : '/'));
  const [pendingScroll, setPendingScroll] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [cartPulse, setCartPulse] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onPopState = () => {
      setPage(window.location.pathname === '/shop' ? '/shop' : '/');
      setPendingScroll(window.location.hash.replace('#', ''));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const target = pendingScroll || (page === '/shop' ? 'shop' : 'home');
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingScroll('');
    }, document.getElementById(target) ? 80 : 520);
    return () => window.clearTimeout(timer);
  }, [page, pendingScroll]);

  const navigate = (path, targetId = '') => {
    const nextPath = path === '/shop' ? '/shop' : '/';
    const nextUrl = `${nextPath}${targetId ? `#${targetId}` : ''}`;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setPage(nextPath);
    setPendingScroll(targetId);
  };

  const pulseCart = () => {
    setCartPulse(true);
    window.setTimeout(() => setCartPulse(false), 750);
  };

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 1900);
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.name === product.name && item.type === product.type);
      if (existing) {
        return current.map((item) =>
          item.name === product.name && item.type === product.type
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }
      return [...current, product];
    });
    pulseCart();
    showToast('Added to Cart');
  };

  const updateQuantity = (name, type, quantity) => {
    setCart((current) =>
      current.map((item) => (item.name === name && item.type === type ? { ...item, quantity } : item))
    );
  };

  const removeItem = (name, type) => {
    setCart((current) => current.filter((item) => item.name !== name || item.type !== type));
  };

  const placeOrder = () => {
    setCartOpen(false);
    setSuccessOpen(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-forest">
      <Navbar
        count={count}
        cartPulse={cartPulse}
        onCartOpen={() => setCartOpen(true)}
        navigate={navigate}
        page={page}
      />
      <main>
        <AnimatePresence mode="wait">
          {page === '/shop' ? (
            <motion.div
              key="shop-page"
              initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <Shop onAdd={addToCart} standalone />
            </motion.div>
          ) : (
            <motion.div
              key="home-page"
              initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <Hero navigate={navigate} />
              <About navigate={navigate} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer navigate={navigate} />
      <Toast message={toast} />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQuantity={updateQuantity}
        onRemove={removeItem}
        onOrder={placeOrder}
      />
      <SuccessModal open={successOpen} onClose={() => setSuccessOpen(false)} />
    </div>
  );
}
