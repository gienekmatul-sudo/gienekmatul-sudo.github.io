import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, BarChart, Megaphone } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';

const CookieSettings = ({ isOpen, onClose, onSave }) => {
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false
  });

  const handleToggle = (key) => {
    if (key === 'essential') return; // Cannot toggle essential
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = () => {
    onSave(preferences);
    onClose();
  };

  const handleRejectAll = () => {
    onSave({
      essential: true,
      analytics: false,
      marketing: false
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] z-[101] w-full max-w-lg p-4"
          >
            <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-xl font-bold text-gray-900">Ustawienia plików cookie</h2>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <p className="text-sm text-gray-600 mb-4">
                  Zarządzaj swoimi preferencjami dotyczącymi plików cookie. Niektóre pliki cookie są niezbędne do prawidłowego działania strony, podczas gdy inne pomagają nam ulepszać nasze usługi.
                </p>

                {/* Essential Cookies */}
                <div className="flex items-start justify-between space-x-4">
                  <div className="flex gap-3">
                    <div className="mt-1 p-2 bg-blue-100 rounded-lg text-blue-600">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Niezbędne</h3>
                      <p className="text-sm text-gray-500 mt-1">Wymagane do podstawowego funkcjonowania strony.</p>
                    </div>
                  </div>
                  <Switch 
                    checked={preferences.essential} 
                    disabled={true} 
                  />
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-start justify-between space-x-4">
                  <div className="flex gap-3">
                    <div className="mt-1 p-2 bg-purple-100 rounded-lg text-purple-600">
                      <BarChart className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Analityczne</h3>
                      <p className="text-sm text-gray-500 mt-1">Pomagają nam zrozumieć, jak użytkownicy korzystają ze strony.</p>
                    </div>
                  </div>
                  <Switch 
                    checked={preferences.analytics} 
                    onCheckedChange={() => handleToggle('analytics')} 
                  />
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-start justify-between space-x-4">
                  <div className="flex gap-3">
                    <div className="mt-1 p-2 bg-pink-100 rounded-lg text-pink-600">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Marketingowe</h3>
                      <p className="text-sm text-gray-500 mt-1">Używane do dostarczania spersonalizowanych reklam.</p>
                    </div>
                  </div>
                  <Switch 
                    checked={preferences.marketing} 
                    onCheckedChange={() => handleToggle('marketing')} 
                  />
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-3 justify-end">
                <Button 
                  variant="outline" 
                  onClick={handleRejectAll}
                  className="w-full sm:w-auto text-gray-700 hover:text-gray-900"
                >
                  Odrzuć opcjonalne
                </Button>
                <Button 
                  onClick={handleSave}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Zapisz preferencje
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CookieSettings;