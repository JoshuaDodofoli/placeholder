// Turns a size on the 1392px design canvas into container units, so it scales with the page.
export const scale = (pixels: number) => `${(pixels / 13.92).toFixed(3)}cqw`;
