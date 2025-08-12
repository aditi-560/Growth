import './App.css'
import Home from './pages/Home'
import Market from './pages/Market'
import MarketDetails from './pages/MarketDetails'

function App() {
  // Simple routing based on current path
  const currentPath = window.location.pathname;
  
  // Check if it's a market details page
  if (currentPath.startsWith('/markets/')) {
    return <MarketDetails />
  }
  
  if (currentPath === '/market') {
    return <Market />
  }
  
  return <Home />
}

export default App
