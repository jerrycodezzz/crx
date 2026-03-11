import type { Meta, StoryObj } from '@storybook/react-vite';

import { Typography } from './Typography.tsx';

const meta = {
  title: 'Foundation/Typography',
  component: Typography,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'dark' },
  },
  tags: ['autodocs'],
  argTypes: {
    fontSize: { control: { type: 'range', min: 12, max: 48, step: 1 } },
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    sampleText: 'Pretendard 프리텐다드',
    fontSize: 24,
  },
};

export const AllWeights: Story = {
  args: {
    sampleText: 'The quick brown fox 다람쥐 헌 쳇바퀴에 타고파',
    fontSize: 20,
  },
};

export const Large: Story = {
  args: {
    sampleText: 'Pretendard 프리텐다드',
    fontSize: 36,
  },
};
