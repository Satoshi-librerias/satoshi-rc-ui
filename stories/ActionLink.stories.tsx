import type { Meta, StoryObj } from "@storybook/react-vite";
import { ActionLink } from "@components";

/**
 * @description Stories del enlace de accion reutilizable.
 * @author Steveen Cues
 * @version 1.0.0
 */
const meta = {
  title: "Moleculas/ActionLink",
  component: ActionLink,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ActionLink>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * @description Enlace primario con flecha animada.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const Basico: Story = {
  args: {
    children: "Habla con nuestro equipo",
    href: "#contact",
  },
};

/**
 * @description Enlace integrado en texto o contenido de tarjetas.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const Integrado: Story = {
  args: {
    children: "Ver detalles",
    href: "#details",
    variant: "inline",
  },
};
