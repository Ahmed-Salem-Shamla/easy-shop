/**
 * Template tag: joins arrays and skips false, null and undefined.
 * It does not escape, so pass only values from this project, never visitor input.
 */
export function html(strings, ...values) {
  return strings.reduce((result, string, index) => {
    const value = values[index - 1];
    const text = Array.isArray(value) ? value.join('') : value;
    return result + (text === false || text == null ? '' : text) + string;
  });
}
