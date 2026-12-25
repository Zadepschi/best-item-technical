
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
import { CatalogPage } from '@/pages/catalog/CatalogPage';

import { ComputersPage } from '@/pages/hardware/computers/ComputersPage';
import { ComputerDetailsPage } from '@/pages/hardware/computers/ComputerDetailsPage';

import AccessoriesPage from '@/pages/hardware/accessories/AccessoriesPage';
import AccessoriesDetailsPage from '@/pages/hardware/accessories/AccessoriesDetailsPage';

import MonitorsPage from '@/pages/hardware/monitors/MonitorsPage';
import MonitorDetailsPage from '@/pages/hardware/monitors/MonitorDetailsPage';

import NetworkingPage from '@/pages/hardware/networking/NetworkingPage';
import NetworkingDetailsPage from '@/pages/hardware/networking/NetworkingDetailsPage';

import { StoragePage } from '@/pages/hardware/storage/StoragePage';
import { StorageDetailsPage } from '@/pages/hardware/storage/StorageDetailsPage';

import { PrintersPage } from '@/pages/printers/PrintersPage';
import { PrinterDetailsPage } from '@/pages/printers/PrinterDetailsPage';

import { ServerPage } from '@/pages/servers/ServersPage';
import { ServerDetailsPage } from '@/pages/servers/ServerDetailsPage';

import { ScrollToTop } from './ScrollToTop';

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<SiteLayout />}>
          {/* Main Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/hardware" element={<HardwarePage />} />
          <Route path="/software" element={<SoftwarePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/catalog" element={<CatalogPage />} />

          {/* Computers */}
          <Route
            path="/hardware/computers"
            element={<ComputersPage />}
          />

          <Route
            path="/hardware/computers/:id"
            element={<ComputerDetailsPage />}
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

          {/* Monitors */}
          <Route
            path="/hardware/monitors"
            element={<MonitorsPage />}
          />

          <Route
            path="/hardware/monitors/:id"
            element={<MonitorDetailsPage />}
          />

                   {/* Networking */}
          <Route
            path="/hardware/networking"
            element={<NetworkingPage />}
          />

          <Route
            path="/hardware/networking/:id"
            element={<NetworkingDetailsPage />}
          />

          <Route
  path="/hardware/storage-hard-drives"
  element={<StoragePage />}
/>
<Route
  path="/hardware/storage-hard-drives/:id"
  element={<StorageDetailsPage />}
/>

<Route
  path="/hardware/printers-supplies"
  element={<PrintersPage />}
/>

<Route
  path="/hardware/printers-supplies/:id"
  element={<PrinterDetailsPage />}
/>
<Route
  path="/hardware/servers"
  element={<ServerPage />}
/>
<Route
  path="/hardware/servers/:id"
  element={<ServerDetailsPage />}
/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
