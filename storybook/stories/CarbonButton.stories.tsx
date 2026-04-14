import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CarbonButton } from '../src/components/CarbonButton';

const meta: Meta<typeof CarbonButton> = {
  title: 'Components/Carbon Primary Button',
  component: CarbonButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A Carbon Design System primary button (extra small) with a text label and Add icon. Uses IBM Plex Sans and the Carbon blue (#0F62FE) palette.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Button label text',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disables the button when true',
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: 'Button',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Button',
    disabled: true,
  },
};

export const CustomLabel: Story = {
  args: {
    label: 'Add Item',
    disabled: false,
  },
};
