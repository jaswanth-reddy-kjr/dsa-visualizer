const labels = Array.from({ length: 20 }, (_, i) => i + 1);

const normalizeComplexity = (value = "") => {
  return value
    .toLowerCase()
    .replaceAll(" ", "")
    .replaceAll("**", "^")
    .replaceAll("²", "^2")
    .replaceAll("³", "^3")
    .replace("o(", "O(")
    .replace(")", ")");
};

const factorial = (n) => {
  let result = 1;
  for (let i = 2; i <= Math.min(n, 8); i++) {
    result *= i;
  }
  return result;
};

const getComplexityFunction = (complexity) => {
  const c = normalizeComplexity(complexity);

  if (c.includes("1")) return (n) => 1;
  if (c.includes("logn")) return (n) => Math.log2(n + 1);
  if (c.includes("nlogn")) return (n) => n * Math.log2(n + 1);
  if (c.includes("n^3")) return (n) => n * n * n;
  if (c.includes("n^2")) return (n) => n * n;
  if (c.includes("2^n")) return (n) => Math.pow(2, Math.min(n, 15));
  if (c.includes("n!")) return (n) => factorial(n);

  if (c.includes("v+e")) return (n) => 2 * n;
  if (c.includes("m+n")) return (n) => 2 * n;
  if (c.includes("n")) return (n) => n;

  return (n) => n;
};


export const createTopicGraph = (best, average, worst) => {
  const complexities = [
    { label: `Best ${best}`, complexity: best },
    { label: `Average ${average}`, complexity: average },
    { label: `Worst ${worst}`, complexity: worst }
  ];

  const rawDatasets = complexities.map((item) => {
    const fn = getComplexityFunction(item.complexity);

    return {
      label: item.label,
      data: labels.map(fn)
    };
  });

  const globalMax = Math.max(
    ...rawDatasets.flatMap((dataset) => dataset.data)
  );

  const scaledDatasets = rawDatasets.map((dataset) => {
    return {
      label: dataset.label,
      data: dataset.data.map((value) =>
        Number(((value / globalMax) * 100).toFixed(2))
      )
    };
  });

  return {
    labels,
    datasets: scaledDatasets
  };
};