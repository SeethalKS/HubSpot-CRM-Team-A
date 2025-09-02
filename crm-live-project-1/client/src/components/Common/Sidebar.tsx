import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Handshake,
  Ticket,
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'deal', label: 'Deal', icon: Handshake },
    { id: 'tickets', label: 'Tickets', icon: Ticket },
  ];

  return (
    <div className="w-[85px] bg-white">
      <nav className="mt-2 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === `/${item.id}`;

          return (
            <button
              key={item.id}
              onClick={() => navigate(`/${item.id}`)}
              className="w-full flex flex-col items-center py-1 px-2 mb-3 rounded-full transition-colors duration-200 hover:bg-gray-50"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 border border-[#eaeef4] ${
                  isActive
                    ? 'bg-[#6436e2] text-white'
                    : 'bg-white text-[#7e92a2]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-normal text-center leading-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
