
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/headerFitStore';
import Content from './components/contentHome';
import Read from './components/readProducts';
import Create from './components/createProduct';
import Footer from './components/footerFitStore';
import './AppFitStore.css';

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
