import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Content from './components/content';
import Read from './components/read';
import Footer from './components/footer';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />

        <Routes>
          <Route path="/" element={<Content />} />
          <Route path="/products" element={<Read />} />
          <Route path="/create" element={<h2>Add Product</h2>} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;