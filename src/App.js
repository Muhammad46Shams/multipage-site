import { Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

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
        </Routes>
    </div>
  );
}

export default App;
