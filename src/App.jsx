import React, { useState } from 'react'; // <--- Import แค่ React

// --- Import คอมโพเนนต์หลัก ---
import Header from './components/Header';
import Footer from './components/Footer';
import AccountSidebar from './components/AccountSidebar';
import WriteReviewModal from './components/WriteReviewModal';

// --- Import หน้าต่างๆ ---
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import ShoppingCart from './pages/ShoppingCart';
import ConfirmOrder from './pages/ConfirmOrder';
import BuyerDashboard from './pages/BuyerDashboard';
import SellerDashboard from './pages/SellerDashboard';
import MyPurchases from './pages/MyPurchases';
import AccountSettings from './pages/AccountSettings';
import UploadSheet from './pages/UploadSheet';

// --- Mock Data (ยังเก็บไว้ที่นี่ได้) ---
const mockUser = {
  name: 'Sophia Carter',
  email: 'sophia.carter@example.com',
  avatar: 'https://placehold.co/100x100/4F46E5/FFFFFF?text=SC',
  stats: {
    purchased: 15,
    uploaded: 5,
    balance: 75.00,
  },
};
const allProducts = [
  {
    id: 1,
    title: 'Calculus I: Complete Course Notes',
    author: 'Professor Anja Sharma',
    price: 15.00,
    image: 'https://placehold.co/600x400/111827/FFFFFF?text=Calculus+I',
    description: 'A comprehensive overview of all topics in Calculus I, including limits, derivatives, integrals, and applications. Perfect for students seeking a thorough understanding of the subject.',
    subject: 'Mathematics',
    course: 'Calculus I',
    year: "Bachelor's degree, 1st year",
    pages: 150,
    published: 2023,
    reviews: [
      { rating: 5, count: 25 },
      { rating: 4, count: 8 },
      { rating: 3, count: 2 },
      { rating: 2, count: 1 },
      { rating: 1, count: 0 },
    ],
    toc: [
      'Chapter 1: Limits and Continuity',
      'Chapter 2: Differentiation',
      'Chapter 3: Applications of Derivatives',
      'Chapter 4: Integration',
    ],
  },
  // --- UPDATED: Added details for other products ---
  {
    id: 2,
    title: 'Linear Algebra',
    author: 'Professor Ethan Carter',
    price: 12.00,
    image: 'https://placehold.co/600x400/111827/FFFFFF?text=Linear+Algebra',
    description: 'Detailed notes on vectors, matrices, determinants, and linear transformations. Covers all major topics for a first-semester course.',
    subject: 'Mathematics',
    course: 'Linear Algebra',
    year: "Bachelor's degree, 1st year",
    pages: 110,
    published: 2023,
    reviews: [],
    toc: [
      'Chapter 1: Systems of Linear Equations',
      'Chapter 2: Vector Spaces',
      'Chapter 3: Eigenvalues and Eigenvectors',
      'Chapter 4: Linear Transformations',
    ],
  },
  {
    id: 3,
    title: 'Probability and Statistics',
    author: 'Professor Olivia Bennett',
    price: 18.00,
    image: 'https://placehold.co/600x400/111827/FFFFFF?text=Statistics',
    description: 'Complete guide to probability theories and statistical analysis methods. Includes real-world examples and practice problems.',
    subject: 'Statistics',
    course: 'Probability and Statistics',
    year: "Bachelor's degree, 2nd year",
    pages: 200,
    published: 2022,
    reviews: [],
    toc: [
      'Chapter 1: Probability Theory',
      'Chapter 2: Random Variables',
      'Chapter 3: Hypothesis Testing',
      'Chapter 4: Regression Analysis',
    ],
  },
  {
    id: 4,
    title: 'Differential Equations Summary',
    author: 'Dr. Kenji Tanaka',
    price: 10.00,
    image: 'https://placehold.co/600x400/111827/FFFFFF?text=Diff+Eq',
    description: 'A concise summary of first and second-order differential equations. Ideal for exam preparation and quick review.',
    subject: 'Mathematics',
    course: 'Differential Equations',
    year: "Bachelor's degree, 2nd year",
    pages: 80,
    published: 2024,
    reviews: [],
    toc: [
      'Part 1: First-Order Equations',
      'Part 2: Second-Order Linear Equations',
      'Part 3: Laplace Transforms',
    ],
  },
];
const mockCart = [
  { ...allProducts[0], quantity: 2 },
  { ...allProducts[1], quantity: 1 },
];

const mockPurchases = [
  {
    id: '#12345',
    date: '2024-05-15',
    total: 25.00,
    status: 'Completed',
    items: [allProducts[2]],
  },
];
// ...

// --- Reusable Components (ย้ายไปไฟล์อื่นแล้ว) ---
// (StarRating, ProductCard ถูกลบไปแล้ว)

// --- Main App Component (ตัวแอปหลัก) ---
export default function App() {
  /**
   * State สำหรับการนำทาง (Navigation)
   * เปลี่ยนค่าเริ่มต้นตรงนี้เพื่อดูหน้าอื่น
   * 'home' 'cart' 'checkout' 'dashboard' 'purchases' 'settings' 'upload' 'seller-dashboard'
   * หรือ 'product-1', 'product-2' ฯลฯ
   */
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState(mockCart);
  const [user, setUser] = useState(mockUser);
  const [products, setProducts] = useState(allProducts);
  const [purchases, setPurchases] = useState(mockPurchases);

  // --- Review Modal State ---
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [productToReview, setProductToReview] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  // --- Cart Logic ---
  const handleAddToCart = (productToAdd) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productToAdd.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...productToAdd, quantity: 1 }];
    });
    // Removed alert for smoother UX
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // --- Review Modal Logic ---
  const handleOpenReviewModal = (product) => {
    setProductToReview(product);
    setShowReviewModal(true);
  };

  const handleCloseReviewModal = () => {
    setShowReviewModal(false);
    setProductToReview(null);
  };

  const handleSubmitReview = (productId, rating) => {
    // ในแอปจริง คุณจะส่งข้อมูลนี้ไปที่ backend
    console.log(`Submitting review for product ${productId} with rating ${rating}`);
    // You could also update the product's review data in the 'products' state here
    handleCloseReviewModal();
  };

  // --- Order Confirmation Logic (No changes, already works) ---
  const handleConfirmOrder = () => {
    if (cart.length === 0) {
      setPage('home'); // Go home if cart is empty
      return;
    }

    // 1. Create new order
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = 2.50; // From ConfirmOrder component
    const total = subtotal + tax;

    const newOrder = {
      id: `#${Math.floor(Math.random() * 90000) + 10000}`, // Random order ID
      date: new Date().toISOString().split('T')[0], // Today's date
      total: total,
      status: 'Completed',
      // Store items as they were in the cart (with quantity)
      items: [ ...cart ], 
    };
    
    // Convert cart items to "owned" items (without quantity) for 'My Purchases' grid
    // const purchasedItemsForGrid = cart.map(item => ({ ...item, quantity: undefined })); // This variable is no longer needed

    // 2. Add to purchases state (at the beginning of the list)
    
    // --- FIX: Removed the complex/buggy setPurchases block that was here ---
    // The block below is the correct, simplified logic.
    
    // We need to fix the mock data structure for this to work
    // Let's simplify: just add the new order. The MyPurchases component will flatten all items.
    setPurchases(prevPurchases => [newOrder, ...prevPurchases]);


    // 3. Clear cart
    setCart([]);

    // 4. Navigate to purchases page
    setPage('purchases');
  };
  
  // --- (NEW) Upload Sheet Logic ---
  const handleUploadSheet = (newSheetData) => {
    const newProduct = {
      id: Date.now(), // Simple unique ID
      author: user.name, // Get from user state
      image: 'https://placehold.co/600x400/111827/FFFFFF?text=New+Sheet', // Generic placeholder
      pages: 50, // Default
      published: new Date().getFullYear(),
      reviews: [], // Start with no reviews
      toc: ['Topic 1: Introduction', 'Topic 2: Core Concepts'], // Default
      ...newSheetData, // Spread the data from the form (title, price, desc, etc.)
      price: parseFloat(newSheetData.price), // Ensure price is a number
    };
    
    // Add to the top of the products list
    setProducts(prevProducts => [newProduct, ...prevProducts]);
    
    // Add to user's stats (visual only)
    setUser(prevUser => ({
        ...prevUser,
        stats: { ...prevUser.stats, uploaded: prevUser.stats.uploaded + 1 }
    }));
    
    // Go to homepage to see it
    setPage('home');
  };
    // <-- 2. ADD FILTERING LOGIC
    const filteredProducts = products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subject.toLowerCase().includes(searchQuery.toLowerCase())
    );
  
    // 1. ฟังก์ชันนี้จะ return *เฉพาะเนื้อหา* ของหน้า
    const renderPageContent = () => {
      if (page.startsWith('product-')) {
        const productId = parseInt(page.split('-')[1]);
        const product = products.find((p) => p.id === productId);
        if (product) {
          return <ProductDetail 
                    product={product} 
                    setPage={setPage} 
                    onAddToCart={handleAddToCart}
                    onOpenReviewModal={handleOpenReviewModal}
                  />;
        } else {
          setPage('home');
          return null;
        }
      }
  
      switch (page) {
        case 'home':
          return <HomePage products={filteredProducts} setPage={setPage} />; // <-- 3. USE FILTERED LIST
        case 'cart':
          return (
            <ShoppingCart
              cart={cart}
              setPage={setPage}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
            />
          );
        case 'checkout':
          return <ConfirmOrder cart={cart} setPage={setPage} onConfirmOrder={handleConfirmOrder} />;
        
        // --- Account Pages (Content Only) ---
        case 'dashboard':
          return <BuyerDashboard user={user} setPage={setPage} />;
        case 'seller-dashboard':
          return <SellerDashboard user={user} setPage={setPage} />;
        case 'purchases':
          return <MyPurchases 
                    purchases={purchases}
                    setPage={setPage} 
                    onOpenReviewModal={handleOpenReviewModal}
                  />;
        case 'settings':
          return <AccountSettings user={user} />;
        case 'upload':
          return <UploadSheet 
                    setPage={setPage} 
                    user={user} 
                    onUploadSheet={handleUploadSheet}
                  />;
        
        default:
          return <HomePage products={filteredProducts} setPage={setPage} />; // <-- 4. USE FILTERED LIST (for default)
      }
    };
  
    // 2. เช็คว่าเป็นหน้า Account หรือไม่
    const isAccountPage = ['dashboard', 'seller-dashboard', 'purchases', 'settings', 'upload'].includes(page);
  
    // 3. Render โครงสร้างหลักของ App
    return (
      <div className="bg-gray-900 min-h-screen font-sans">
        <Header
          setPage={setPage}
          cartItemCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
          user={user}
          searchQuery={searchQuery} // <-- 5. PASS STATE DOWN
          setSearchQuery={setSearchQuery} // <-- 6. PASS SETTER DOWN
        />
        
        {isAccountPage ? (
          // --- Layout สำหรับหน้า Account (มี Sidebar) ---
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row">
              <AccountSidebar user={user} activePage={page} setPage={setPage} />
              <main className="flex-1 text-white">
                {renderPageContent()}
              </main>
            </div>
          </div>
        ) : (
          // --- Layout สำหรับหน้าทั่วไป (ไม่มี Sidebar) ---
          <main>
            {renderPageContent()}
          </main>
        )}
  
        <Footer />
  
        {/* Render Review Modal (if active) */}
        {showReviewModal && productToReview && (
          <WriteReviewModal
            product={productToReview}
            onClose={handleCloseReviewModal}
            onSubmit={handleSubmitReview}
          />
        )}
      </div>
    );
  }