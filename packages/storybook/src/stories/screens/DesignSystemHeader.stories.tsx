import type { Meta, StoryObj } from '@storybook/react';
import { DesignSystemHeader } from './DesignSystemHeader';

const meta = {
  title: 'Screens/DesignSystemHeader',
  component: DesignSystemHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    section: {
      description: 'Nom de la section (ex : Composants partagés)',
      control: 'text',
    },
    title: {
      description: 'Titre principal de la page',
      control: 'text',
    },
    lastUpdate: {
      description: 'Date de dernière mise à jour (ex : 03/25)',
      control: 'text',
    },
    status: {
      description: 'Libellé du statut affiché dans le badge',
      control: 'text',
    },
  },
} satisfies Meta<typeof DesignSystemHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Buttons: Story = {
  args: {
    section: 'Composants partagés',
    title: 'Buttons',
    lastUpdate: '03/25',
    status: 'À jour',
  },
};

export const Typography: Story = {
  args: {
    section: 'Fondations',
    title: 'Typography',
    lastUpdate: '02/25',
    status: 'À jour',
  },
};

export const Tokens: Story = {
  args: {
    section: 'Fondations',
    title: 'Tokens',
    lastUpdate: '01/25',
    status: 'À jour',
  },
};
