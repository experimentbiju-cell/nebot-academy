import SocialSidebar from './components/SocialSidebar';
import SchoolFooter from './components/SchoolFooter';
import ScrollToTop from './components/ScrollToTop';
import SchoolNavbar from './components/SchoolNavbar';
import HomePage from './pages/HomePage';

const App = () => {
  return (
    <div className="min-h-screen bg-base-100">
      <SchoolNavbar />
      <HomePage/>
      <SocialSidebar /> 
      <SchoolFooter />
      <ScrollToTop />
    </div>
  )
}

export default App
