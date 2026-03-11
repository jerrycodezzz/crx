import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { Button } from './Button.tsx';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Example/Button1',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    weight: {
      control: 'select',
      options: ['Thin', 'ExtraLight', 'Light', 'Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold', 'Black'],
    },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    primary: true,
    label: '검색',
  },
};

export const Secondary: Story = {
  args: {
    primary: false,
    label: '검색',
  },
};

export const PrimaryOutline: Story = {
  args: {
    primary: true,
    outline: true,
    label: '검색',
  },
};

export const SecondaryOutline: Story = {
  args: {
    primary: false,
    outline: true,
    label: '검색',
  },
};


export const XS: Story = {
  args: {
    size: 'xs',
    label: 'Button',
  },
};

export const SM: Story = {
  args: {
    size: 'sm',
    label: 'Button',
  },
};

export const MD: Story = {
  args: {
    size: 'md',
    label: 'Button',
  },
};

export const LG: Story = {
  args: {
    size: 'lg',
    label: 'Button',
  },
};

export const XL: Story = {
  args: {
    size: 'xl',
    label: 'Button',
  },
};
