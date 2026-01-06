import { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Strategies from './pages/Strategies';
import Fundamental from './pages/Fundamental';
import News from './pages/News';

type Page = 'home' | 'strategies' | 'fundamental' | 'news';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    const hash = window.location.hash.slice(1) as Page;
    if (['home', 'strategies', 'fundamental', 'news'].includes(hash)) {
      setCurrentPage(hash);
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'strategies':
        return <Strategies />;
      case 'fundamental':
        return <Fundamental />;
      case 'news':
        return <News />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
