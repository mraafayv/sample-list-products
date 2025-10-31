export const useCategoryColors = () => {
  const getCategoryColorVariable = (category: string): string => {
    const cssVariableName = `--color-category-${category}`;
    return `var(${cssVariableName}, var(--color-category-default))`;
  };

  return {
    getCategoryColorVariable,
  };
};
