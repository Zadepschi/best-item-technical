
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { SiteLayout } from '../layouts/SiteLayout';

import { HomePage } from '../../pages/home/HomePage';
import { HardwarePage } from '../../pages/hardware/HardwarePage';
import { SoftwarePage } from '../../pages/software/SoftwarePage';
import { SolutionsPage } from '../../pages/solutions/SolutionsPage';
import { ServicesPage } from '../../pages/services/ServicesPage';
import { IndustriesPage } from '../../pages/industries/IndustriesPage';
import { AboutPage } from '../../pages/about/AboutPage';
import { ContactPage } from '../../pages/contact/ContactPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/hardware" element={<HardwarePage />} />
          <Route path="/software" element={<SoftwarePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}