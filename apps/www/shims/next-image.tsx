type Props = Omit<React.ComponentProps<"img">, "src"> & {
  src: string | { src: string }
  fill?: boolean
  priority?: boolean
  unoptimized?: boolean
}

// `next/image` for previews on this site, which has no server to resize images.
export default function Image({
  src,
  alt,
  fill,
  priority,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- not an attribute of <img>
  unoptimized,
  style,
  ...props
}: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === "string" ? src : src.src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      style={
        fill
          ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style }
          : style
      }
      {...props}
    />
  )
}
