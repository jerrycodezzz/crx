import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button.tsx';

const meta = {
  title: 'Example/Button1/Overview',
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

const rows = [
  { label: 'Primary', props: { primary: true } },
  { label: 'Secondary', props: { primary: false } },
  { label: 'Primary Outline', props: { primary: true, outline: true } },
  { label: 'Secondary Outline', props: { primary: false, outline: true } },
] as const;

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {rows.map(({ label, props }) => (
        <section key={label}>
          <h3 style={{ margin: '0 0 12px', fontSize: 14, color: '#666' }}>{label}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {sizes.map((size) => (
              <Button key={size} {...props} label={size} size={size} />
            ))}
          </div>
        </section>
      ))}

      <section>
        <h3 style={{ margin: '0 0 12px', fontSize: 14, color: '#666' }}>Font Weights (Primary / Medium)</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
          {(['Thin', 'Light', 'Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold', 'Black'] as const).map(
            (weight) => (
              <Button key={weight} primary label={weight} size="md" weight={weight} />
            ),
          )}
        </div>
      </section>
    </div>
  ),
};
