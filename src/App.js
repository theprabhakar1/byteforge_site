import logo from './logo.svg';
import './App.css';
// import Navigaton.js from './Components/Navigation.js';
import Navigation from './Components/Navigation.js';
import ByteForgeServices from './Components/ByteForgeServices.js';
import LaunchPage from './Components/LaunchPage.js';
import InfinityPage from './Components/InfinityPage.js';
import AboutPage from './Components/AboutPage.js';
import ContactPage from './Components/ContactPage.js';
function App() {
  return (
  <> 
  <Navigation/>
  <ByteForgeServices/>
  <LaunchPage/>
  <InfinityPage/>
  <AboutPage/>
  <ContactPage/>
  </>
  );
}

export default App;
