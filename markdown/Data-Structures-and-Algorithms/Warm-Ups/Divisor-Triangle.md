1. Complete the method `divisor_triangle()` such that for any integer array of single digit numbers. The method prints out 9 rows of numbers. If the digit is divisible by 1, then it appears in the first row. If the digit is divisible by 2, it appears in the second row. And so on.  For example, if `arr = {1,2,3,4,5,6,7,8,9}` is passed to the program, it will output:

```
1 2 3 4 5 6 7 8 9
  2   4   6   8  
    3     6     9
      4       8 
        5 
          6 
            7 
              8 
                9
```

1. First, write a test case for the program above(both the input array and the intended output).
2. Then, write the method described above. `public static int[] divisor_triangle(int[] arrx){`