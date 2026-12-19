import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import './styles.css';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Pricing from './pages/Pricing.jsx';
import Contact from './pages/Contact.jsx';
import Credits from './pages/Credits.jsx';

const pages = { home: Home, about: About, pricing: Pricing, contact: Contact, credits: Credits };
const key = document.body.dataset.page in pages ? document.body.dataset.page : 'home';
const Page = pages[key];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Layout page={key} closing={key !== 'contact'}>
        <Page />
      </Layout>
    </MotionConfig>
  </StrictMode>,
);
