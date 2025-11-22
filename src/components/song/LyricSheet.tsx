import React, { useState } from 'react';
import { LYRIC_DATA } from '../../constants/constants';
import { LyricLine } from '../../types/types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const LyricSheet: React.FC = () => {
  const [fontSize, setFontSize] = useState(16);

  return (
    <div className="flex flex-col gap-8">
      {/* Toolbar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/50">Cỡ chữ:</span>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setFontSize(Math.max(12, fontSize - 2))}
            className="w-8 h-8 bg-white/10 hover:bg-primary hover:text-black"
          >
            -
          </Button>
          <span className="text-white w-8 text-center">{fontSize}</span>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setFontSize(Math.min(24, fontSize + 2))}
            className="w-8 h-8 bg-white/10 hover:bg-primary hover:text-black"
          >
            +
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" className="text-xs border border-white/5">
            Đổi Tone
          </Button>
          <Button variant="secondary" size="sm" className="text-xs border border-white/5">
            Cuộn tự động
          </Button>
        </div>
      </Card>

      {/* Sheet Content */}
      <Card className="p-6 md:p-10 min-h-[500px] shadow-2xl shadow-black/20">
        <h2 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Vệt Nắng Cuối Trời</h2>

        <div className="font-mono leading-loose" style={{ fontSize: `${fontSize}px` }}>
          {LYRIC_DATA.map((line: LyricLine, lineIndex: number) => (
            <div key={lineIndex} className="flex flex-wrap items-end mb-6 min-h-[2em]">
              {line.words.map((word, wordIndex) => (
                <div key={wordIndex} className="flex flex-col relative mr-1 group">
                  {word.chord && (
                    <span className="text-primary font-bold mb-1 select-none cursor-pointer hover:scale-110 transition-transform origin-bottom-left">
                      {word.chord}
                    </span>
                  )}
                  <span className={`${word.text.startsWith('[') ? 'text-yellow-500 font-bold mt-2' : 'text-white/90'}`}>
                    {word.text || '\u00A0'}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};