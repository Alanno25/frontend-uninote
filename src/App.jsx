import React, { useState } from 'react';

// --- Import คอมโพเนนต์หลัก ---
import Header from './components/Header';
import Footer from './components/Footer';
import AccountSidebar from './components/AccountSidebar';
import WriteReviewModal from './components/WriteReviewModal';

// --- Import หน้าต่างๆ ---
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import ConfirmOrder from './pages/ConfirmOrder';
import BuyerDashboard from './pages/BuyerDashboard';
import SellerDashboard from './pages/SellerDashboard';
import MyPurchases from './pages/MyPurchases';
import AccountSettings from './pages/AccountSettings';
import UploadSheet from './pages/UploadSheet';

// --- Mock Data ---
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

const mockPurchases = [
  {
    id: '#12345',
    date: '2024-05-15',
    total: 25.00,
    status: 'Completed',
    items: [allProducts[2]],
  },
];

// --- Main App Component ---
export default function App() {
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null); // สินค้าที่เลือกซื้อ
  const [user, setUser] = useState(mockUser);
  const [products, setProducts] = useState(allProducts);
  const [purchases, setPurchases] = useState(mockPurchases);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [productToReview, setProductToReview] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --- Buy Now Logic (แทนที่ Add to Cart) ---
  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setPage('checkout');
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
    console.log(`Submitting review for product ${productId} with rating ${rating}`);
    handleCloseReviewModal();
  };

  // --- Order Confirmation Logic ---
  const handleConfirmOrder = () => {
    if (!selectedProduct) {
      setPage('home');
      return;
    }

    const newOrder = {
      id: `#${Math.floor(Math.random() * 90000) + 10000}`,
      date: new Date().toISOString().split('T')[0],
      total: selectedProduct.price,
      status: 'Completed',
      items: [selectedProduct],
    };

    setPurchases(prevPurchases => [newOrder, ...prevPurchases]);
    setSelectedProduct(null);
    setPage('purchases');
  };

  // --- Upload Sheet Logic ---
  const handleUploadSheet = (newSheetData) => {
    const newProduct = {
      id: Date.now(),
      author: user.name,
      image: 'https://placehold.co/600x400/111827/FFFFFF?text=New+Sheet',
      pages: 50,
      published: new Date().getFullYear(),
      reviews: [],
      toc: ['Topic 1: Introduction', 'Topic 2: Core Concepts'],
      ...newSheetData,
      price: parseFloat(newSheetData.price),
    };

    setProducts(prevProducts => [newProduct, ...prevProducts]);
    setUser(prevUser => ({
      ...prevUser,
      stats: { ...prevUser.stats, uploaded: prevUser.stats.uploaded + 1 }
    }));
    setPage('home');
  };

  // --- Filtering Logic ---
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- Page Content Rendering ---
  const renderPageContent = () => {
    if (page.startsWith('product-')) {
      const productId = parseInt(page.split('-')[1]);
      const product = products.find((p) => p.id === productId);
      if (product) {
        return <ProductDetail
          product={product}
          setPage={setPage}
          onBuyNow={handleBuyNow}
          onOpenReviewModal={handleOpenReviewModal}
        />;
      } else {
        setPage('home');
        return null;
      }
    }

    switch (page) {
      case 'home':
        return <HomePage products={filteredProducts} setPage={setPage} />;

      case 'checkout':
        return <ConfirmOrder
          product={selectedProduct}
          setPage={setPage}
          onConfirmOrder={handleConfirmOrder}
        />;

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
        return <HomePage products={filteredProducts} setPage={setPage} />;
    }
  };

  const isAccountPage = ['dashboard', 'seller-dashboard', 'purchases', 'settings', 'upload'].includes(page);

  return (
    <div className="bg-gray-900 min-h-screen font-sans">
      <Header
        setPage={setPage}
        user={user}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {isAccountPage ? (
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row">
            <AccountSidebar user={user} activePage={page} setPage={setPage} />
            <main className="flex-1 text-white">
              {renderPageContent()}
            </main>
          </div>
        </div>
      ) : (
        <main>
          {renderPageContent()}
        </main>
      )}

      <Footer />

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