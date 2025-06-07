import React from 'react';

interface VoteButtonsProps {
  unit: 'tshirt' | 'fibonacci';
  onVote: (vote: number) => void;
}

const VoteButtons: React.FC<VoteButtonsProps> = ({ unit, onVote }) => {
  const tshirtSizes = ['XS', 'S', 'M', 'L', 'XL'];
  const fibonacciSizes = [1, 2, 3, 5, 8, 13];

  const sizes = unit === 'tshirt' ? tshirtSizes : fibonacciSizes;

  return (
    <div>
      {sizes.map((size) => (
        <button key={size} onClick={() => onVote(size)}>
          {size}
        </button>
      ))}
    </div>
  );
};

export default VoteButtons;