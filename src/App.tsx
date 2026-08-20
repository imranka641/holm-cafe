/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { FloorVibesSection } from './components/FloorVibesSection';
import { RoasterySection } from './components/RoasterySection';
import { CateringCartSection } from './components/CateringCartSection';
import { CommunitySection } from './components/CommunitySection';
import { LocationContactSection } from './components/LocationContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { TrayDrawer } from './components/TrayDrawer';
import { QuickActionPill } from './components/QuickActionPill';
import { MenuItem, TrayItem } from './types';

export default function App() {
  const [tray, setTray] = useState<TrayItem[]>(() => {
    try {
      const saved = localStorage.getItem('holm_table_tray');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isTrayOpen, setIsTrayOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('holm_table_tray', JSON.stringify(tray));
    } catch {
      // ignore storage error
    }
  }, [tray]);

  const handleAddToTray = (item: MenuItem, option?: string, milk?: string) => {
    setTray((prev) => {
      // check if identical item exists
      const existingIdx = prev.findIndex(
        (t) =>
          t.item.id === item.id &&
          t.selectedOption === option &&
          t.selectedMilk === milk
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            item,
            quantity: 1,
            selectedOption: option,
            selectedMilk: milk,
          },
        ];
      }
    });
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setTray((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setTray((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearTray = () => {
    setTray([]);
  };

  const totalTrayCount = tray.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] dark:bg-[#120B08] text-[#291811] dark:text-[#FAF7F2] selection:bg-[#E6CAAA] selection:text-[#1c110b] transition-colors duration-300">
      {/* Top Navigation Bar with live Cairo hours & Wi-Fi */}
      <Navbar
        trayCount={totalTrayCount}
        onOpenTray={() => setIsTrayOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 pb-16 sm:pb-0">
        {/* 1. Hero / Landing Section */}
        <Hero />

        {/* 2. The Interactive Menu Experience */}
        <MenuSection onAddToTray={handleAddToTray} />

        {/* 3. The "Two Floors, Two Vibes" Space Section */}
        <FloorVibesSection />

        {/* 4. In-House Roastery (E-Commerce Storefront) */}
        <RoasterySection />

        {/* 5. Event Catering Pop-Up & Ice Cream Cart Service */}
        <CateringCartSection />

        {/* 6. Social Proof, Instagram Carousel & Reviews */}
        <CommunitySection />

        {/* 7. Location, Live Google Maps & Validated Contact */}
        <LocationContactSection />

        {/* 8. FAQ Section */}
        <FaqSection />
      </main>

      {/* Footer with Business Core Data & Metadata */}
      <Footer />

      {/* Interactive Table Tray / Takeaway Order Slip Drawer */}
      <TrayDrawer
        isOpen={isTrayOpen}
        onClose={() => setIsTrayOpen(false)}
        tray={tray}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearTray={handleClearTray}
      />

      {/* Mobile Floating Bottom Action Pill */}
      <QuickActionPill
        trayCount={totalTrayCount}
        onOpenTray={() => setIsTrayOpen(true)}
      />
    </div>
  );
}
