import { fontWeight, type FontWeightName } from '../tokens/fontWeight';
import './button.css';

export interface ButtonProps {
    primary?: boolean;
    outline?: boolean;
    backgroundColor?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    weight?: FontWeightName;
    label: string;
    onClick?: () => void;
}

export const Button = ({
    primary = true,
    outline = false,
    size = 'md',
    weight = 'Bold',
    backgroundColor,
    label,
    ...props
}: ButtonProps) => {
    const color = primary ? 'primary' : 'secondary';
    const variant = outline ? `${color}-outline` : color;
    return (
        <button
            type="button"
            className={['storybook-button', `storybook-button--${size}`, `storybook-button--${variant}`].join(' ')}
            style={{ backgroundColor, fontWeight: fontWeight[weight] }}
            {...props}
        >
            {label}
        </button>
    );
};
