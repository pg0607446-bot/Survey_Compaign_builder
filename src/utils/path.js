// Tiny immutable get/set helpers that work with dotted paths like "style.title.margin.top"
export const getPath = (obj, path) =>
  path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);

export const setPath = (obj, path, value) => {
  const [key, ...rest] = path.split('.');
  const copy = Array.isArray(obj) ? [...obj] : { ...obj };
  copy[key] = rest.length ? setPath(obj[key], rest.join('.'), value) : value;
  return copy;
};
