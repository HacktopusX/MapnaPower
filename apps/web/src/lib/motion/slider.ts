const SLIDE_OFFSET = 56;

export function horizontalSlideVariants(reduceMotion: boolean) {
  if (reduceMotion) {
    return {
      enter: { opacity: 1, x: 0 },
      center: { opacity: 1, x: 0 },
      exit: { opacity: 1, x: 0 },
    };
  }

  return {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction * SLIDE_OFFSET,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction * -SLIDE_OFFSET,
    }),
  };
}
