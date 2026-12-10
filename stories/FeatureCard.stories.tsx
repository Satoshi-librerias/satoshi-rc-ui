import type { Meta, StoryObj } from "@storybook/react-vite";
import { LuCode } from "react-icons/lu";
import { FeatureCard } from "@components";

/**
 * @description Stories de la tarjeta reutilizable de caracteristicas.
 * @author Steveen Cues
 * @version 1.0.0
 */
const meta = {
  title: "Moleculas/FeatureCard",
  component: FeatureCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof FeatureCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * @description Tarjeta con descripcion y contenido adicional.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const Caracteristica: Story = {
  args: {
    description: "Creamos soluciones digitales para desafios complejos.",
    icon: <LuCode aria-hidden="true" size={22} />,
    number: "01",
    title: "Desarrollo de software",
  },
};

/**
 * @description Tarjeta compacta para pilares y atributos.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const Compacta: Story = {
  args: {
    icon: <LuCode aria-hidden="true" size={18} />,
    number: "02",
    title: "Colaboracion cercana",
    variant: "compact",
  },
};
