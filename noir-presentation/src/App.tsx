import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CoverPage } from './pages/CoverPage'
import { AboutProjectPage } from './pages/AboutProjectPage'
import { BrandStylePage } from './pages/BrandStylePage'
import { HomepageShowcasePage } from './pages/HomepageShowcasePage'
import { CatalogShowcasePage } from './pages/CatalogShowcasePage'
import { ProductPageShowcasePage } from './pages/ProductPageShowcasePage'
import { CartCheckoutShowcasePage } from './pages/CartCheckoutShowcasePage'
import { WishlistAccountShowcasePage } from './pages/WishlistAccountShowcasePage'
import { ResponsiveShowcasePage } from './pages/ResponsiveShowcasePage'
import { FeaturesPage } from './pages/FeaturesPage'
import { FinalPage } from './pages/FinalPage'
import { Nav } from './components/Nav'
import { ScrollReveal } from './components/ScrollReveal'

function App() {
  return (
    <Router>
      <div className="app min-h-screen bg-[#090A0C] text-[#E8E8E5]">
        <Nav />
        <main>
          <ScrollReveal>
            <Routes>
              <Route path="/" element={<CoverPage />} />
              <Route path="/about" element={<AboutProjectPage />} />
              <Route path="/brand" element={<BrandStylePage />} />
              <Route path="/homepage" element={<HomepageShowcasePage />} />
              <Route path="/catalog" element={<CatalogShowcasePage />} />
              <Route path="/product" element={<ProductPageShowcasePage />} />
              <Route path="/cart-checkout" element={<CartCheckoutShowcasePage />} />
              <Route path="/wishlist-account" element={<WishlistAccountShowcasePage />} />
              <Route path="/responsive" element={<ResponsiveShowcasePage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/final" element={<FinalPage />} />
            </Routes>
          </ScrollReveal>
        </main>
      </div>
    </Router>
  )
}

export default App