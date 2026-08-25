import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Category from './pages/Category';
import Article from './pages/Article';
import About from './pages/About';
import Privacy from './pages/Privacy';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/categoria/:slug" element={<Category />} />
      <Route path="/noticia/:id" element={<Article />} />
      <Route path="/sobre" element={<About />} />
      <Route path="/privacidade" element={<Privacy />} />
    </Routes>
  );
}
