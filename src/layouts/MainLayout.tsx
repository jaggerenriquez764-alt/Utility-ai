import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Footer } from '../components/Footer';
import { AdBanner } from '../components/AdBanner';
import { ADSTERRA_ADS } from '../config/ads';

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8 flex flex-col">
          <div className="mx-auto w-full max-w-7xl flex-1 flex gap-6 items-start">
            <div className="flex-1 min-w-0 flex flex-col">
              <Outlet />
            </div>
            <aside
              className="hidden xl:flex flex-col items-center shrink-0 w-[176px] sticky top-4 self-start"
              aria-label="Sidebar advertisement"
            >
              <AdBanner ad={ADSTERRA_ADS.banner160x600_1} />
            </aside>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
