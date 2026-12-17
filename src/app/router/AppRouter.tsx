
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { SiteLayout } from '@/app/layouts/SiteLayout';
import { HomePage } from '@/pages/home/HomePage';
import { HardwarePage } from '@/pages/hardware/HardwarePage';
import { SoftwarePage } from '@/pages/software/SoftwarePage';
import { SolutionsPage } from '@/pages/solutions/SolutionsPage';
import { ServicesPage } from '@/pages/services/ServicesPage';
import { IndustriesPage } from '@/pages/industries/IndustriesPage';
import { AboutPage } from '@/pages/about/AboutPage';
import { ContactPage } from '@/pages/contact/ContactPage';
import { ComputersPage } from '@/pages/hardware/computers/ComputersPage';
import { ComputerDetailsPage } from '@/pages/hardware/computers/ComputerDetailsPage';
import { ScrollToTop } from './ScrollToTop';
import AccessoriesPage from '@/pages/hardware/accessories/AccessoriesPage';
import AccessoriesDetailsPage from '@/pages/hardware/accessories/AccessoriesDetailsPage';

export function AppRouter() {
  return (
    <BrowserRouter>
     <ScrollToTop />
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

          {/* Computers */}
          <Route path="/hardware/computers" element={<ComputersPage />}
          />

          {/* Computer Details */}
          <Route path="/hardware/computers/:id" element={<ComputerDetailsPage />}
          />
          {/* Computer Accessories */}
<Route
  path="/hardware/computer-accessories"
  element={<AccessoriesPage />}
/>
<Route
  path="/hardware/computer-accessories/:id"
  element={<AccessoriesDetailsPage />}
/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
