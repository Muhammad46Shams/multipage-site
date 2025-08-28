import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Article from './pages/Article';

function App() {
  return (
    <div className="App">
        <nav>
          <h1>Articles</h1>
          <NavLink to='/'>Home</NavLink>
          <br />
          <NavLink to='/about'>About</NavLink>
          <br />
          <NavLink to='/contact'>Contact</NavLink>
          <br />

        </nav>
        <Routes>
          <Route path='/' element={<Home />}>
          </Route>

          <Route path='/about' element={<About />}>
          </Route>

          <Route path='/contact' element={<Contact />}>
          </Route>

           <Route path='/article/:id' element={<Article />}>
          </Route>

           {/* default redirect to home page */}
          <Route path="*" element={<Navigate to="/" />} />
          
        </Routes>
    </div>
  );
}

export default App;
