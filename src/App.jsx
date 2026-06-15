import Header from './components/Header/Header';
import CoverPage from './components/CoverPage/CoverPage';
import About from './components/About/About';
import WhyAttend from './components/WhyAttend/WhyAttend';
import PastEvents from './components/PastEvents/PastEvents';
import Themes from './components/Themes/Themes';
import Partners from './components/Partners/Partners';
import Delegate from './components/Delegate/Delegate';
import Spot from './components/Spot/Spot';
import JoinUs from './components/JoinUs/JoinUs';
import Touch from './components/Touch/Touch';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <section id="coverpage"><CoverPage /></section>
        <section id="about"><About /></section>
        <section id="whyattend"><WhyAttend /></section>
        <section id="pastevents"><PastEvents /></section>
        <section id="theme"><Themes /></section>
        <section id="partners"><Partners /></section>
        <section id="delegate"><Delegate /></section>
        <section id="spot"><Spot /></section>
        <section id="joinus"><JoinUs /></section>
        <section id="touch"><Touch /></section>
      </main>
      <Footer />
    </div>
  );
}

export default App;