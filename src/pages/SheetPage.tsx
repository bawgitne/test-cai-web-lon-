import React from 'react';
import { ChordLeftSidebar } from '../components/song/ChordLeftSidebar';
import { LyricSheet } from '../components/song/LyricSheet';
import { CommentSection } from '../components/social/CommentSection';
import { Sidebar } from '../components/shared/Sidebar';

interface SheetPageProps {
    onBack: () => void;
}

export const SheetPage: React.FC<SheetPageProps> = ({ onBack }) => {
    return (
        <div className="animate-fade-in">
            {/* Breadcrumb / Back Button */}
            <div className="mb-6 flex items-center gap-2">
                <button
                    onClick={onBack}
                    className="flex items-center gap-1 text-white/50 hover:text-white transition-colors text-sm"
                >
                    <span className="material-icons-sharp text-base">arrow_back</span>
                    Quay lại chi tiết
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column - Sticky Chords */}
                <div className="lg:col-span-2 relative h-full">
                    <ChordLeftSidebar />
                </div>

                {/* Middle Column - Sheet & Comments */}
                <div className="lg:col-span-7 flex flex-col">
                    <LyricSheet />
                    <CommentSection />
                </div>

                {/* Right Column - Recommendations */}
                <div className="lg:col-span-3">
                    <Sidebar />
                </div>
            </div>
        </div>
    );
};