  // Q1: Find the Product
    function Find_Prod(arr) {
      let product = 1;
      for (let i = 0; i < arr.length; i++) product *= arr[i];
      return product;
    }

    // Q2: Find the Sum
    function Find_Sum(arr) {
      let sum = 0;
      for (let i = 0; i < arr.length; i++) sum += arr[i];
      return sum;
    }

    // Q3: Count Occurrences
    function findCount(N, K, A) {
      let count = 0;
      for (let i = 0; i < N; i++) if (A[i] === K) count++;
      return count;
    }

    // Q4: Even Odd
    function findEvenOdd(N, A) {
      let evenSum = 0, oddSum = 0;
      for (let i = 0; i < N; i++) {
        if (A[i] % 2 === 0) evenSum += A[i];
        else oddSum += A[i];
      }
      return [evenSum, oddSum];
    }

    // Q5: Find whether the number is present or not
    function Find_Num(N, A, M) {
      for (let i = 0; i < N; i++) if (A[i] === M) return "YES";
      return "NO";
    }

    // Q6: Higher Age
    function highAge(N, A) {
      let result = [];
      for (let i = 0; i < N; i++) if (A[i] >= 18) result.push(A[i]);
      return result;
    }

    // Q7: Increment the Array Elements
    function Inc_Arr(N, A) {
      let updated = A.map(x => x + 1);
      console.log("Q7:", updated.join(" "));
    }

    // Q8: Pass or Fail
    function isAllPass(N, A) {
      for (let i = 0; i < N; i++) if (A[i] < 32) return "NO";
      return "YES";
    }

    // Q9: Unique Color Shirt
    function uniqueColorShirts(N, C) {
      let freq = {};
      for (let i = 0; i < N; i++) freq[C[i]] = (freq[C[i]] || 0) + 1;
      let count = 0;
      for (let color in freq) if (freq[color] === 1) count++;
      return count;
    }

    // Q10: Min and Max
    function MinMax(N, A) {
      let min = A[0], max = A[0];
      for (let i = 1; i < N; i++) {
        if (A[i] < min) min = A[i];
        if (A[i] > max) max = A[i];
      }
      return [min, max];
    }

    // Sample Console Outputs
    console.log("Q1:", Find_Prod([1, 2, 3, 4, 5]));
    console.log("Q2:", Find_Sum([1, 2, 3, 4, 5]));
    console.log("Q3:", findCount(4, 3, [3, 3, 1, 2]));
    console.log("Q4:", findEvenOdd(7, [1, 2, 3, 4, 5, 6, 7]));
    console.log("Q5:", Find_Num(5, [1, 2, 3, 4, 5], 2));
    console.log("Q6:", highAge(6, [11, 23, 3, 45, 72, 68]));
    Inc_Arr(5, [1, 2, 3, 4, 5]); // Q7 output
    console.log("Q8:", isAllPass(7, [13, 89, 45, 98, 67, 45, 54]));
    console.log("Q9:", uniqueColorShirts(6, [3, 2, 4, 1, 2, 3]));
    console.log("Q10:", MinMax(7, [33, 11, 44, 66, 22, 77, 11]));