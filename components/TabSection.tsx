import React from 'react';
import { TABS } from '../constants';
import { Tab } from '../types';

interface TabCardProps {
  tab: Tab;
  onViewSheet: () => void;
}

const TabCard: React.FC<TabCardProps> = ({ tab, onViewSheet }) => {
  return (
    <div className="group relative bg-white/[0.03] p-5 rounded-xl border border-white/5 transition-all duration-300 hover:bg-[#1a2e22] hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-grow">
          <h3 className="font-semibold text-lg text-white group-hover:text-primary transition-colors">
            {tab.title}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/50 mt-2">
            <span className="bg-white/5 px-2 py-0.5 rounded text-xs">By {tab.author}</span>
            {tab.tone && <span className="font-medium text-white/70">Tone: {tab.tone}</span>}
            <div className="flex items-center gap-1 text-yellow-400">
              <span className="material-icons-sharp text-base">star</span>
              <span className="text-white/70">{tab.rating} ({tab.ratingCount})</span>
            </div>
            <span className="text-xs">{tab.timeAgo}</span>
          </div>
        </div>
        
        <div className="absolute right-4 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 sm:scale-95 group-hover:sm:scale-100 translate-x-4 group-hover:translate-x-0">
           <button 
            onClick={onViewSheet}
            className="bg-primary text-background-dark font-bold py-2 px-5 rounded-full text-sm hover:brightness-110 shadow-lg shadow-primary/30 whitespace-nowrap cursor-pointer"
           >
            Xem ngay
          </button>
        </div>
      </div>
    </div>
  );
};

interface TabSectionProps {
    onViewSheet: () => void;
}

export const TabSection: React.FC<TabSectionProps> = ({ onViewSheet }) => {
  return (
    <div className="lg:col-span-2 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-white flex items-center gap-3">
        <span className="w-1 h-8 bg-primary rounded-full"></span>
        Hợp âm & Tab
      </h2>
      <div className="flex flex-col gap-3">
        {TABS.map((tab) => (
          <TabCard key={tab.id} tab={tab} onViewSheet={onViewSheet} />
        ))}
      </div>
      
      <div className="mt-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/10">
        <div className="flex items-start gap-4">
            <span className="material-icons-sharp text-primary text-3xl">lightbulb</span>
            <div>
                <h4 className="text-white font-bold text-lg">Gợi ý</h4>
                <p className="text-white/60 text-sm mt-1">Đăng nhập để có thể lưu bài hát vào danh sách yêu thích và nhận thông báo khi có bản hợp âm mới.</p>
            </div>
        </div>
      </div>
    </div>
  );
};