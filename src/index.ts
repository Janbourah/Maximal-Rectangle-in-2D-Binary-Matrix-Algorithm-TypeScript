function maximalRectangle(matrix: number[][]): number {
  if (!matrix || matrix.length === 0 || matrix[0]?.length === 0) {
    return 0;
  }

  const rows = matrix.length;
  const cols = matrix[0]!.length;

  // This array will store the heights of the histogram for the current row
  const heights: number[] = new Array(cols).fill(0);
  let maxArea = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // If the cell is 1, add to the height of the column.
      // If the cell is 0, the height resets to 0.
      if (matrix[r]![c] === 1) {
        heights[c] = (heights[c] ?? 0) + 1;
      } else {
        heights[c] = 0;
      }
    }

    // Calculate the largest rectangle for the current row's histogram
    maxArea = Math.max(maxArea, largestRectangleArea(heights));
  }

  return maxArea;
}

function largestRectangleArea(heights: number[]): number {
  let maxArea = 0;
  const stack: number[] = [];

  for (let i = 0; i < heights.length; i++) {
    while (stack.length > 0) {
      const topIndex = stack[stack.length - 1]!;
      if (!(heights[i]! < heights[topIndex]!)) break;
      const height = heights[stack.pop()!]!;
      const width = stack.length === 0 ? i : i - stack[stack.length - 1]! - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }

  while (stack.length > 0) {
    const height = heights[stack.pop()!]!;
    const width =
      stack.length === 0
        ? heights.length
        : heights.length - stack[stack.length - 1]! - 1;
    maxArea = Math.max(maxArea, height * width);
  }

  return maxArea;
}

// Example
const mat = [
  [0, 1, 1, 0],
  [1, 1, 1, 1],
  [1, 1, 1, 1],
  [1, 1, 0, 0],
];

const result = maximalRectangle(mat);
console.log(`The area of the largest rectangle is: ${result}`);
// Expected Output: The area of the largest rectangle is: 8
