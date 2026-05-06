import React, { useMemo } from 'react';
import { pinyin } from 'pinyin-pro';

interface PinyinTextProps {
  text: string;
}

export const PinyinText: React.FC<PinyinTextProps> = ({ text }) => {
  const parsed = useMemo(() => {
    return pinyin(text, { type: 'all' }) as any[];
  }, [text]);

  return (
    <div className="pinyin-text-container">
      {parsed.map((item, index) => {
        if (item.isZh) {
          return (
            <ruby key={index} className="ruby-char">
              {item.origin}
              <rt>{item.pinyin}</rt>
            </ruby>
          );
        }
        return <span key={index} className="normal-char">{item.origin}</span>;
      })}
    </div>
  );
};
