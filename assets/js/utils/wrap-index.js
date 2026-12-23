/** Keeps an index inside a list: after the last item comes the first. */
export const wrapIndex = (index, length) => (index + length) % length;
