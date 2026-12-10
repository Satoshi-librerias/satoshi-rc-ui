import type { Meta, StoryObj } from "@storybook/react-vite";
import { SocialLinks } from "@components";

/**
 * @description Stories de los enlaces accesibles a redes sociales.
 * @author Steveen Cues
 * @version 1.0.0
 */
const meta = {
  title: "Moleculas/SocialLinks",
  component: SocialLinks,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SocialLinks>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * @description Enlaces sociales sobre un fondo de imagen.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const SobreImagen: Story = {
  args: {
    links: [
      { href: "https://github.com", label: "GitHub", name: "github" },
      {
        href: "https://linkedin.com",
        label: "LinkedIn",
        name: "linkedin",
      },
    ],
    variant: "overlay",
  },
};

/**
 * @description Enlaces sociales sobre el fondo del tema actual.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const Predeterminada: Story = {
  args: {
    links: [
      { href: "https://github.com", label: "GitHub", name: "github" },
      {
        href: "https://linkedin.com",
        label: "LinkedIn",
        name: "linkedin",
      },
    ],
  },
};
