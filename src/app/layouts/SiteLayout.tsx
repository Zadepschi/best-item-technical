
import { Outlet } from 'react-router-dom';

import { Header } from '../../widgets/header/Header';
import { Footer } from '../../widgets/footer/Footer';

export function SiteLayout() {
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
    </>
  );
}