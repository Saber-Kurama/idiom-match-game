import React from 'react';
import type { TileData } from '../hooks/useGameEngine';

interface TileProps {
  tile: TileData;
  isSelected: boolean;
  selectionIndex: number;
  onClick: (id: string) => void;
}

export const Tile: React.FC<TileProps> = ({ tile, isSelected, selectionIndex, onClick }) => {
  return (
    <div 
      className={`tile ${isSelected ? 'selected' : ''} ${tile.isMatched ? 'matched' : ''} ${tile.isError ? 'error' : ''}`}
      onClick={() => onClick(tile.id)}
    >
      {isSelected && !tile.isMatched && !tile.isError && (
        <div className="tile-index-badge">{selectionIndex + 1}</div>
      )}
      {tile.char}
    </div>
  );
};
