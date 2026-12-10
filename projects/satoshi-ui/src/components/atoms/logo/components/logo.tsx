import type { FC, JSX } from "react";
import { sanitizeHref } from "@libs";
import type { LogoProps } from "../types/logo.types";

/**
 * @description Logo reutilizable que permite configurar la imagen, el texto
 * alternativo, las dimensiones y el enlace de destino. Con mobileSrc muestra
 * un isotipo de 44px en movil y el logo completo de 128x68 desde md.
 * @example
 * <Logo src="/logo.svg" alt={t("common.brandAlt")} href="/" width={48} />
 * @author Steveen Cues
 * @version 1.2.0
 */
export const Logo: FC<LogoProps> = ({
  src,
  mobileSrc,
  alt,
  href,
  width,
  height,
  className = "",
  imageClassName = "",
}): JSX.Element => {
  const image =
    mobileSrc === undefined ? (
      <img
        alt={alt}
        className={imageClassName}
        height={height}
        src={src}
        width={width}
      />
    ) : (
      <>
        <img
          alt={alt}
          className={`${imageClassName} h-11 w-11 md:hidden`.trim()}
          src={mobileSrc}
        />
        <img
          alt=""
          aria-hidden="true"
          className={`${imageClassName} hidden h-[68px] w-32 md:block`.trim()}
          src={src}
        />
      </>
    );

  if (href === undefined) {
    return <span className={className}>{image}</span>;
  }

  return (
    <a aria-label={alt} className={className} href={sanitizeHref(href)}>
      {image}
    </a>
  );
};

export default Logo;
