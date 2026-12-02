
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Content from './components/content';
import Read from './components/read';
import Create from './components/create';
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
          <Route path="/create" element={<Create />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
