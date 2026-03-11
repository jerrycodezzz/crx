import './typography.css';
import { fontWeight } from '../tokens/fontWeight';

const weights = Object.entries(fontWeight).map(([name, value]) => ({ name, value }));

export interface TypographyProps {
  sampleText?: string;
  fontSize?: number;
}

export const Typography = ({
  sampleText = 'Pretendard 프리텐다드',
  fontSize = 24,
}: TypographyProps) => {
  return (
    <div className="typography-specimen">
      {weights.map(({ name, value }) => (
        <p
          key={value}
          className="typography-specimen__row"
          style={{ fontWeight: value, fontSize }}
        >
          {sampleText} {name}
        </p>
      ))}
    </div>
  );
};
