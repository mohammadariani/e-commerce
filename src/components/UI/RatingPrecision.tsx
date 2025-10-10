import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';
import type { Product } from '../productData';

interface RatingDisplayProps {
  productData: Product[];
  selectedId?: number;
}

function RatingDisplay({ productData, selectedId = 1 }: RatingDisplayProps) {
  const selectedProduct = productData.find((p) => p.id === selectedId);
  const value = selectedProduct?.rating ?? 0;
  const maxStars = 5;
  const fullStars = Math.floor(value);
  const decimal = value - fullStars;

  return (
    <div
      className="flex flex-row"
      dir="ltr"
    >
      {Array(maxStars)
        .fill(null)
        .map((_, index) => {
          const starNumber = index + 1;
          return starNumber <= fullStars ? (
            <FaStar
              key={index}
              style={{ color: 'gold' }}
            />
          ) : starNumber > fullStars + 1 ? (
            <FaRegStar
              key={index}
              style={{ color: 'gray' }}
            />
          ) : decimal > 0 ? (
            decimal >= 0.5 ? (
              <FaStarHalfAlt
                key={index}
                style={{ color: 'gold' }}
              />
            ) : (
              <div
                key={index}
                style={{ width: `${decimal * 100}%`, overflow: 'hidden' }}
              >
                <FaStar style={{ color: 'gold' }} />
              </div>
            )
          ) : (
            <FaRegStar
              key={index}
              style={{ color: 'gray' }}
            />
          );
        })}
    </div>
  );
}

export default RatingDisplay;
