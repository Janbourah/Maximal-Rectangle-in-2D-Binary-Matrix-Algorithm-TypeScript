# Maximal-Rectangle-in-2D-Binary-Matrix-Algorithm-TypeScript

finding the largest rectangular sub-matrix containing only 1s within a 2D binary matrix.

# Algorithmic Intuition

This problem is a clever 2D extension of the Largest Rectangle in Histogram problem.
Instead of searching for 2D boundaries blindly, we can transform the matrix into a series of 1D histograms. We iterate through the matrix row by row. At each row, we treat the current row as the "ground" and count the number of consecutive 1s stretching upwards.

- If a cell contains a 1, the bar height for that column increases by 1.
- If a cell contains a 0, the bar height drops to 0 (because a rectangle cannot contain a 0).
  For every row, once we have updated our heights array, we simply pass it into our $O(N)$ Monotonic Stack helper function to find the maximum rectangle that sits on that specific row. We keep track of the global maximum across all rows.

# Code Walkthrough

1. State Initialization

```
const cols = matrix[0].length;
const heights: number[] = new Array(cols).fill(0);
let maxArea = 0;
```

We initialize a heights array to store the accumulated column heights, starting with all zeroes. We also initialize maxArea to track the absolute largest rectangle found.

2. Building the Histogram (Row by Row)

```
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (matrix[r][c] === 1) {
            heights[c] += 1;
        } else {
            heights[c] = 0;
        }
    }}
```

We process the matrix one row at a time. For every column c in row r:

- Accumulation: If matrix[r][c] is 1, we increment heights[c]. This represents a vertical stack of 1s.
- Reset: If matrix[r][c] is 0, the foundation is broken. We must reset heights[c] to 0.

3. Evaluating the Row

```
maxArea = Math.max(maxArea, largestRectangleArea(heights));
```

At the end of processing a row, the heights array perfectly represents a histogram resting on row r. We pass this array into our largestRectangleArea helper function (which uses a monotonic stack to find the max area in $O(C)$ time). We update our global maxArea if the current row yielded a better result.

# Complexity Analysis

- Time Complexity: $O(R \times C)$ where $R$ is the number of rows and $C$ is the number of columns. We visit every cell in the matrix to update the heights, and for each row, the histogram helper function processes the $C$ columns in linear time.
- Space Complexity: $O(C)$. We only need extra memory to store the heights array of size $C$, plus the stack used inside the helper function, which also takes at most $O(C)$ space.
