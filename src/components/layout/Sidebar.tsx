import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Lightbulb,
  Thermometer,
  Camera,
  Zap,
  Shield,
  Battery,
  Settings,
  LogOut,
  Home,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
  const { t } = useLanguage();
  const { logout } = useAuth();

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: t.nav.dashboard },
    { to: '/devices', icon: Lightbulb, label: t.nav.devices },
    { to: '/sensors', icon: Thermometer, label: t.nav.sensors },
    { to: '/cameras', icon: Camera, label: t.nav.cameras },
    { to: '/automations', icon: Zap, label: t.nav.automations },
    { to: '/security', icon: Shield, label: t.nav.security },
    { to: '/energy', icon: Battery, label: t.nav.energy },
    { to: '/settings', icon: Settings, label: t.nav.settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-black">Maison</h1>
            <p className="text-sm text-gray-500">Intelligente</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">{t.nav.logout}</span>
        </button>
      </div>
    </aside>
  );
}
