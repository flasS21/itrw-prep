import type { ProblemCategory } from '@/types';

export const week2Problems: ProblemCategory[] = [
  {
    category: 'Core Arrays & Searching',
    color: '#00D4AA',
    problems: [
      {
        id: 'w2-second-largest',
        name: '01. Second Largest Element',
        difficulty: 'Easy',
        pattern: 'Running State · One Pass',
        estimatedTime: '~15 min',
        why: 'Sorting for two values is wasted work; every element must be seen once — asymptotically tight O(n).',
        category: 'Core Arrays & Searching',
        summary: 'Return the second-largest distinct value in an integer array. Return -1 if fewer than two distinct values exist — a repeated maximum does not count as a second rank. Example: [3,1,4,2,4] -> 3; [5,5,5] -> -1.',
        approach: [
          'Sorting solves it in O(n log n) but does more work than needed — only the top two distinct values matter.',
          'Initialize max = Integer.MIN_VALUE and second = Integer.MIN_VALUE.',
          'Scan once: when n > max, demote old max to second and update max = n.',
          'Otherwise if n > second && n != max, update second = n.',
          'Return second == Integer.MIN_VALUE ? -1 : second.'
        ],
        timeComplexity: 'O(n) — one pass through the array',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n log n) time, O(1)-O(log n) space (Sort & scan back)',
        edgeCases: [
          'All elements equal -> -1, not the repeated value.',
          'Initialize trackers to Integer.MIN_VALUE, never 0 — negative-only arrays break a 0 baseline.',
          'The check n != max stops a duplicate max from being mistaken for second place.'
        ],
        interviewLine: 'I only need the top two distinct values, so I scan once and carry two running trackers - O(n).',
        bruteForceCode: `int getSecondLargestBrute(int[] a) {
    if (a == null || a.length < 2) return -1;
    Arrays.sort(a);
    int max = a[a.length - 1];
    for (int i = a.length - 2; i >= 0; i--)
        if (a[i] != max) return a[i];
    return -1;
}`,
        javaCode: `int getSecondLargestOptimal(int[] a) {
    if (a == null || a.length < 2) return -1;
    int max = Integer.MIN_VALUE, second = max;
    for (int n : a) {
        if (n > max) { second = max; max = n; }
        else if (n > second && n != max) second = n;
    }
    return second == Integer.MIN_VALUE ? -1 : second;
}`
      },
      {
        id: 'w2-move-zeroes',
        name: '02. Move Zeroes',
        difficulty: 'Easy',
        pattern: 'Two Pointers · In-Place',
        estimatedTime: '~15 min',
        why: 'Stable compaction reuses the input array in O(1) space instead of allocating a temporary array.',
        category: 'Core Arrays & Searching',
        summary: 'Move every zero in an integer array to the end while preserving the relative order of all non-zero elements. Perform the transformation in-place. Example: [0,1,0,3,12] -> [1,3,12,0,0].',
        approach: [
          'The non-zero sequence is already in the required relative order.',
          'Maintain a write pointer insertPosition = 0 for the next non-zero.',
          'First pass: copy each non-zero value forward to nums[insertPosition++].',
          'Second pass: fill the unused suffix (while insertPosition < nums.length) with zeroes.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(n) space (Temporary array)',
        edgeCases: [
          'Empty or null input.',
          'No zeroes or all zeroes.',
          'Zero at the beginning or end.',
          'Do not swap carelessly if relative order must remain stable.'
        ],
        interviewLine: 'I treat the array as a stable stream of non-zero values: write them forward, then fill the remaining slots with zeroes.',
        bruteForceCode: `void moveZeroesBrute(int[] nums) {
    if (nums == null || nums.length == 0) return;
    int[] temp = new int[nums.length];
    int index = 0;
    for (int num : nums)
        if (num != 0) temp[index++] = num;
    for (int i = 0; i < nums.length; i++)
        nums[i] = temp[i];
}`,
        javaCode: `void moveZeroesOptimal(int[] nums) {
    if (nums == null || nums.length == 0) return;
    int insertPosition = 0;
    for (int num : nums)
        if (num != 0) nums[insertPosition++] = num;
    while (insertPosition < nums.length)
        nums[insertPosition++] = 0;
}`
      },
      {
        id: 'w2-kadane-max-subarray',
        name: "03. Kadane's Algorithm (Maximum Subarray)",
        difficulty: 'Medium',
        pattern: 'Dynamic Programming · Running State',
        estimatedTime: '~20 min',
        why: 'Replaces O(n^2) enumeration of every start/end pair with one pass and two scalar states.',
        category: 'Core Arrays & Searching',
        summary: 'Given an integer array, find the contiguous subarray with the largest sum and return that maximum sum. Example: [-2,1,-3,4,-1,2,1,-5,4] -> 6.',
        approach: [
          'Initialize currentSum = nums[0] and maxSum = nums[0].',
          'For each position i from 1 to n - 1, the best subarray ending at i is either nums[i] alone or currentSum + nums[i].',
          'Update currentSum = Math.max(nums[i], currentSum + nums[i]).',
          'Update maxSum = Math.max(maxSum, currentSum).'
        ],
        timeComplexity: 'O(n) — one pass with two scalar states',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n^2) time, O(1) space (Enumerates every start/end pair)',
        edgeCases: [
          'Single element.',
          'All negative values — do not reset the running sum to 0.',
          'All positive values.',
          'A contiguous subarray is not the same as a subsequence.'
        ],
        interviewLine: 'I keep the best subarray sum ending at the current position, either extending it or restarting at the current element.',
        bruteForceCode: `int maxSubArrayBrute(int[] nums) {
    if (nums == null || nums.length == 0) return 0;
    int maxSum = Integer.MIN_VALUE;
    for (int i = 0; i < nums.length; i++) {
        int currentSum = 0;
        for (int j = i; j < nums.length; j++) {
            currentSum += nums[j];
            maxSum = Math.max(maxSum, currentSum);
        }
    }
    return maxSum;
}`,
        javaCode: `int maxSubArrayOptimal(int[] nums) {
    if (nums == null || nums.length == 0) return 0;
    int currentSum = nums[0], maxSum = nums[0];
    for (int i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}`
      },
      {
        id: 'w2-binary-search',
        name: '04. Binary Search',
        difficulty: 'Easy',
        pattern: 'Divide and Conquer · Sorted Array',
        estimatedTime: '~15 min',
        why: 'Each comparison discards half the search space instead of ignoring sorted-order information.',
        category: 'Core Arrays & Searching',
        summary: 'Given a sorted array of integers and a target value, return the target index if it exists; otherwise return -1. Example: [1,3,5,7,9], target=7 -> 3.',
        approach: [
          'Maintain search interval [left, right] initialized to [0, nums.length - 1].',
          'While left <= right, compute mid = left + (right - left) / 2 to avoid overflow.',
          'If nums[mid] == target, return mid.',
          'If nums[mid] < target, search right half (left = mid + 1); else search left half (right = mid - 1).'
        ],
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(1) space (Linear scan)',
        edgeCases: [
          'Empty array or one element.',
          'Target at either endpoint.',
          'Target absent between two values.',
          'Use left + (right - left) / 2 when overflow matters.'
        ],
        interviewLine: 'Because the array is sorted, each midpoint comparison eliminates half the search space while keeping any valid target inside [left, right].',
        bruteForceCode: `int binarySearchBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++)
        if (nums[i] == target) return i;
    return -1;
}`,
        javaCode: `int binarySearchOptimal(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`
      },
      {
        id: 'w2-first-last-occurrence',
        name: '05. First & Last Occurrence',
        difficulty: 'Medium',
        pattern: 'Boundary Search · Binary Search',
        estimatedTime: '~20 min',
        why: 'Turns ordinary binary search into two logarithmic boundary searches when duplicates exist.',
        category: 'Core Arrays & Searching',
        summary: 'Given a sorted array and a target value, return the first and last indices where the target occurs. Return [-1,-1] if absent. Example: [5,7,7,8,8,10], target=8 -> [3,4].',
        approach: [
          'Run one binary search biased left (right = mid - 1 on match) to find the first occurrence.',
          'If first == -1, return [-1, -1] immediately.',
          'Run a second binary search biased right (left = mid + 1 on match) to find the last occurrence.'
        ],
        timeComplexity: 'O(log n) — two logarithmic boundary searches',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(1) space (Linear scan)',
        edgeCases: [
          'Target absent.',
          'One matching element.',
          'All elements equal target.',
          'Do not stop at the first midpoint match; duplicates may lie beyond it.'
        ],
        interviewLine: 'When duplicates exist in sorted data, I turn ordinary binary search into two boundary searches — one biased left, one biased right.',
        bruteForceCode: `int[] searchRangeBrute(int[] nums, int target) {
    int first = -1, last = -1;
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == target) {
            if (first == -1) first = i;
            last = i;
        }
    }
    return new int[]{first, last};
}`,
        javaCode: `int[] searchRangeOptimal(int[] nums, int target) {
    int first = findBound(nums, target, true);
    if (first == -1) return new int[]{-1, -1};
    int last = findBound(nums, target, false);
    return new int[]{first, last};
}

int findBound(int[] nums, int target, boolean first) {
    int left = 0, right = nums.length - 1, bound = -1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) {
            bound = mid;
            if (first) right = mid - 1;
            else left = mid + 1;
        } else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return bound;
}`
      },
      {
        id: 'w2-dutch-national-flag',
        name: '06. Sort 0/1/2 (Dutch National Flag)',
        difficulty: 'Medium',
        pattern: 'Three Pointers · In-Place Partitioning',
        estimatedTime: '~20 min',
        why: 'Achieves one-pass three-way partitioning in O(n) time and O(1) space.',
        category: 'Core Arrays & Searching',
        summary: 'Given an array containing only 0, 1, and 2, sort it in ascending order in-place. Example: [2,0,2,1,1,0] -> [0,0,1,1,2,2].',
        approach: [
          'Maintain three regions: [0, low) are 0s, [low, mid) are 1s, and (high, n) are 2s.',
          'mid scans the unknown region while mid <= high.',
          'If nums[mid] == 0, swap(low++, mid++). If 1, mid++.',
          'If 2, swap(mid, high--) without advancing mid because the swapped-in value is unknown.'
        ],
        timeComplexity: 'O(n) — one-pass three-way partitioning',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(1) space (Two-pass count & rewrite)',
        edgeCases: [
          'Empty or one element.',
          'All zeroes, ones, or twos.',
          'Only two values present.',
          'Do not advance mid after swapping a 2 to high.'
        ],
        interviewLine: 'Three known values suggest three-way partitioning: zeroes left, ones in the middle, twos right.',
        bruteForceCode: `void sortColorsBrute(int[] nums) {
    int count0 = 0, count1 = 0, count2 = 0;
    for (int num : nums) {
        if (num == 0) count0++;
        else if (num == 1) count1++;
        else count2++;
    }
    int i = 0;
    while (count0-- > 0) nums[i++] = 0;
    while (count1-- > 0) nums[i++] = 1;
    while (count2-- > 0) nums[i++] = 2;
}`,
        javaCode: `void sortColorsOptimal(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums, low++, mid++);
        else if (nums[mid] == 1) mid++;
        else swap(nums, mid, high--);
    }
}

void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
}`
      },
      {
        id: 'w2-two-sum',
        name: '07. Two Sum',
        difficulty: 'Easy',
        pattern: 'Hashing · Complement Lookup',
        estimatedTime: '~15 min',
        why: 'Trades O(n) memory for expected O(1) complement lookup in a single pass.',
        category: 'Core Arrays & Searching',
        summary: 'Given an integer array and a target, return indices of two distinct elements whose values add to the target. Assume exactly one valid pair. Example: [2,7,11,15], target=9 -> [0,1].',
        approach: [
          'For each value x, the exact partner is target - x.',
          'Use a HashMap<Integer, Integer> mapping seen value -> index.',
          'Check map.containsKey(target - nums[i]) BEFORE inserting nums[i] so an element cannot pair with itself.'
        ],
        timeComplexity: 'O(n) expected — one-pass HashMap lookup',
        spaceComplexity: 'O(n)',
        bruteForceComplexity: 'O(n^2) time, O(1) space (All pairs checked explicitly)',
        edgeCases: [
          'Duplicate values such as [3,3], target=6.',
          'Negative values.',
          'Check the map before inserting the current value.',
          'State expected O(1) for hash lookup, not strict worst-case O(1).'
        ],
        interviewLine: 'I know the exact partner I need at each step, so I cache seen values and check the complement.',
        bruteForceCode: `int[] twoSumBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++)
        for (int j = i + 1; j < nums.length; j++)
            if (nums[i] + nums[j] == target)
                return new int[]{i, j};
    return new int[]{};
}`,
        javaCode: `int[] twoSumOptimal(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (map.containsKey(need))
            return new int[]{map.get(need), i};
        map.put(nums[i], i);
    }
    return new int[]{};
}`
      },
      {
        id: 'w2-find-duplicate',
        name: '08. Find Duplicate',
        difficulty: 'Medium',
        pattern: "Cycle Detection · Floyd's Algorithm",
        estimatedTime: '~25 min',
        why: 'Strict O(1) space without modifying the array rules out HashSet and sorting; value-range [1,n] forms a linked-list cycle.',
        category: 'Core Arrays & Searching',
        summary: 'Given n+1 integers where every value is in [1,n], find the duplicate. The array should not be modified in the strict version. Example: [1,3,4,2,2] -> 2.',
        approach: [
          'Treat each nums[i] as a next pointer; with n+1 nodes and values in [1,n], a cycle must exist.',
          'Phase 1: move slow = nums[slow] and fast = nums[nums[fast]] until they meet.',
          'Phase 2: reset slow = nums[0] and advance both by 1 step until slow == fast; the meeting point is the duplicate.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n^2) time, O(1) space (Pair comparison; HashSet is O(n) space)',
        edgeCases: [
          'Duplicate appears twice or many times.',
          'Verify the [1,n] value-range invariant before using Floyd.',
          'Fast moves two links; the second phase locates the cycle entrance.'
        ],
        interviewLine: 'The strict space constraint rules out a HashSet, so I reinterpret the array as a linked list and use Floyd cycle detection.',
        bruteForceCode: `int findDuplicateBrute(int[] nums) {
    for (int i = 0; i < nums.length; i++)
        for (int j = i + 1; j < nums.length; j++)
            if (nums[i] == nums[j]) return nums[i];
    return -1;
}`,
        javaCode: `int findDuplicateOptimal(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`
      },
      {
        id: 'w2-remove-duplicates',
        name: '09. Remove Duplicates',
        difficulty: 'Easy',
        pattern: 'Two Pointers · In-Place',
        estimatedTime: '~15 min',
        why: 'Sortedness makes duplicates adjacent, allowing O(1) in-place compaction without a LinkedHashSet.',
        category: 'Core Arrays & Searching',
        summary: 'Given a sorted array, remove duplicates in-place so each unique value appears once and return the number of unique elements. Example: [1,1,2] -> length 2, with [1,2,...] at the front.',
        approach: [
          'Keep slow write pointer i = 0 at the last unique value written.',
          'Let j scan from 1 to nums.length - 1.',
          'Whenever nums[j] != nums[i], increment i and write nums[i] = nums[j].',
          'Return i + 1 as the logical length.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(n) space (LinkedHashSet)',
        edgeCases: [
          'Empty or single-element input.',
          'All elements identical.',
          'No duplicates.',
          'Return i + 1, not i; the suffix after the logical length need not be cleared.'
        ],
        interviewLine: 'Because duplicates are adjacent, I keep a write pointer on the last unique value and scan forward.',
        bruteForceCode: `int removeDuplicatesHashSet(int[] nums) {
    if (nums == null || nums.length == 0) return 0;
    LinkedHashSet<Integer> set = new LinkedHashSet<>();
    for (int num : nums) set.add(num);
    int index = 0;
    for (int num : set) nums[index++] = num;
    return set.size();
}`,
        javaCode: `int removeDuplicatesOptimal(int[] nums) {
    if (nums == null || nums.length == 0) return 0;
    int i = 0;
    for (int j = 1; j < nums.length; j++) {
        if (nums[j] != nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }
    return i + 1;
}`
      },
      {
        id: 'w2-rotate-array',
        name: '10. Rotate Array',
        difficulty: 'Medium',
        pattern: 'Reversal Algorithm · In-Place',
        estimatedTime: '~20 min',
        why: 'Repeated shifting costs O(nk); modulo reduction plus three reversals recreates the rotated order in O(n) time and O(1) space.',
        category: 'Core Arrays & Searching',
        summary: 'Rotate an array to the right by k steps in-place. Example: [1,2,3,4,5,6,7], k=3 -> [5,6,7,1,2,3,4].',
        approach: [
          'Reduce k modulo n (k %= n).',
          'Reverse the entire array [0, n - 1].',
          'Reverse the first k elements [0, k - 1].',
          'Reverse the remaining n - k elements [k, n - 1].'
        ],
        timeComplexity: 'O(n) — three constant-pass reversals',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(nk) time, O(1) space (Shift k times)',
        edgeCases: [
          'Empty or single-element array.',
          'k = 0 or k = n.',
          'k > n — reduce with k %= n.',
          'Avoid invalid reverse ranges when k = 0.'
        ],
        interviewLine: 'Repeated shifting costs O(nk); modulo reduction plus three reversals recreates the rotated order in O(n) time and O(1) space.',
        bruteForceCode: `void rotateBrute(int[] nums, int k) {
    int n = nums.length;
    if (n == 0) return;
    k %= n;
    for (int i = 0; i < k; i++) {
        int last = nums[n - 1];
        for (int j = n - 1; j > 0; j--)
            nums[j] = nums[j - 1];
        nums[0] = last;
    }
}`,
        javaCode: `void rotateOptimal(int[] nums, int k) {
    int n = nums.length;
    if (n == 0) return;
    k %= n;
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}

void reverse(int[] a, int s, int e) {
    while (s < e) {
        int t = a[s]; a[s] = a[e]; a[e] = t;
        s++; e--;
    }
}`
      },
      {
        id: 'w2-missing-number',
        name: '11. Missing Number',
        difficulty: 'Easy',
        pattern: 'XOR · Bit Manipulation',
        estimatedTime: '~15 min',
        why: 'XOR cancellation needs no auxiliary storage and avoids integer overflow from sum formulas.',
        category: 'Core Arrays & Searching',
        summary: 'Given n distinct numbers from [0,n] with exactly one missing, return the missing number. Example: [3,0,1] -> 2.',
        approach: [
          'Initialize missing = nums.length (which accounts for n).',
          'Loop i from 0 to nums.length - 1 and XOR both i and nums[i] into missing.',
          'Every present value cancels with its matching index (x ^ x = 0), leaving only the missing value.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n log n) time, O(1)-O(log n) space (Sort then scan)',
        edgeCases: [
          'Missing 0.',
          'Missing n.',
          'Single-element input.',
          'The expected range includes n; do not omit it.'
        ],
        interviewLine: 'Because the complete range is known, XOR makes every present value cancel with its matching index.',
        bruteForceCode: `int missingNumberBrute(int[] nums) {
    Arrays.sort(nums);
    for (int i = 0; i < nums.length; i++)
        if (nums[i] != i) return i;
    return nums.length;
}`,
        javaCode: `int missingNumberOptimal(int[] nums) {
    int missing = nums.length;
    for (int i = 0; i < nums.length; i++)
        missing ^= i ^ nums[i];
    return missing;
}`
      },
      {
        id: 'w2-max-sum-subarray-k',
        name: '12. Max Sum Subarray of Size K',
        difficulty: 'Easy',
        pattern: 'Fixed-Size Sliding Window',
        estimatedTime: '~15 min',
        why: 'Each element enters and leaves the window once, eliminating the O(nk) inner recomputation.',
        category: 'Core Arrays & Searching',
        summary: 'Given an integer array and fixed window size k, find the maximum sum of any contiguous subarray of exactly k elements. Example: [2,1,5,1,3,2], k=3 -> 9.',
        approach: [
          'Validate arr != null, k > 0, and arr.length >= k.',
          'Compute the sum of the first k elements as windowSum and set maxSum = windowSum.',
          'Slide i from k to arr.length - 1: windowSum = windowSum - arr[i - k] + arr[i].',
          'Update maxSum = Math.max(maxSum, windowSum).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(nk) time, O(1) space (Recomputes each overlapping window)',
        edgeCases: [
          'k = 1 or k = n.',
          'k > n or k <= 0.',
          'All negative values — initialize maxSum from the first valid window.',
          'The outgoing element is arr[i - k], not arr[i - k + 1].'
        ],
        interviewLine: 'Overlapping windows repeat almost all their work, so I reuse the previous sum by subtracting the outgoing element and adding the incoming one.',
        bruteForceCode: `int maxSumBrute(int[] arr, int k) {
    if (arr == null || k <= 0 || arr.length < k) return -1;
    int maxSum = Integer.MIN_VALUE;
    for (int i = 0; i <= arr.length - k; i++) {
        int currentSum = 0;
        for (int j = 0; j < k; j++)
            currentSum += arr[i + j];
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}`,
        javaCode: `int maxSumOptimal(int[] arr, int k) {
    if (arr == null || k <= 0 || arr.length < k) return -1;
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    int maxSum = windowSum;
    for (int i = k; i < arr.length; i++) {
        windowSum = windowSum - arr[i - k] + arr[i];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}`
      },
      {
        id: 'w2-merge-sorted-arrays',
        name: '13. Merge Sorted Arrays',
        difficulty: 'Easy',
        pattern: 'Two Pointers · In-Place Merge',
        estimatedTime: '~20 min',
        why: 'Backward merge avoids overwriting unread nums1 values and removes the O((m+n) log(m+n)) sort.',
        category: 'Core Arrays & Searching',
        summary: 'Given two sorted arrays where nums1 has enough trailing space for nums2, merge nums2 into nums1 in sorted order in-place. Example: [1,2,3,0,0,0] + [2,5,6] -> [1,2,2,3,5,6].',
        approach: [
          'Set p1 = m - 1, p2 = n - 1, and write pointer p = m + n - 1.',
          'While p1 >= 0 && p2 >= 0, write the larger of nums1[p1] and nums2[p2] into nums1[p--].',
          'Copy any remaining elements from nums2 (while p2 >= 0).'
        ],
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O((m+n) log(m+n)) time, O(1)-O(log(m+n)) space (Append then sort)',
        edgeCases: [
          'm = 0 or n = 0.',
          'All nums1 values smaller than nums2, or vice versa.',
          'Duplicate values.',
          'Copy remaining nums2 values after the main merge.'
        ],
        interviewLine: 'Because nums1 has free space at the end, I compare the largest remaining values and fill backward.',
        bruteForceCode: `void mergeBrute(int[] nums1, int m, int[] nums2, int n) {
    for (int i = 0; i < n; i++)
        nums1[m + i] = nums2[i];
    Arrays.sort(nums1);
}`,
        javaCode: `void mergeOptimal(int[] nums1, int m, int[] nums2, int n) {
    int p1 = m - 1, p2 = n - 1, p = m + n - 1;
    while (p1 >= 0 && p2 >= 0) {
        if (nums1[p1] > nums2[p2]) nums1[p--] = nums1[p1--];
        else nums1[p--] = nums2[p2--];
    }
    while (p2 >= 0)
        nums1[p--] = nums2[p2--];
}`
      },
      {
        id: 'w2-majority-element',
        name: '14. Majority Element',
        difficulty: 'Easy',
        pattern: 'Voting Algorithm · Boyer-Moore',
        estimatedTime: '~20 min',
        why: 'One scan with candidate + balance replaces O(n^2) recounting and O(n) HashMap frequency storage.',
        category: 'Core Arrays & Searching',
        summary: 'Given an array, return the element that appears strictly more than n/2 times. Assume such an element exists. Example: [3,2,3] -> 3.',
        approach: [
          'Keep candidate = 0 and count = 0.',
          'For each num: if count == 0, set candidate = num.',
          'Increment count if num == candidate, else decrement count.',
          'A strict majority survives pair cancellation.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n^2) time, O(1) space (HashMap is O(n) expected time, O(n) space)',
        edgeCases: [
          'Single element.',
          'Majority barely exceeds n/2.',
          'If no majority is guaranteed, verify the candidate with a second pass.',
          'The balance count is not the candidate\'s exact frequency.'
        ],
        interviewLine: 'A strict majority cannot be fully cancelled by all other values, so Boyer-Moore reduces frequency tracking to a candidate and a balance.',
        bruteForceCode: `int majorityElementBrute(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        int count = 0;
        for (int j = 0; j < n; j++)
            if (nums[i] == nums[j]) count++;
        if (count > n / 2) return nums[i];
    }
    return -1;
}`,
        javaCode: `int majorityElementOptimal(int[] nums) {
    int candidate = 0, count = 0;
    for (int num : nums) {
        if (count == 0) candidate = num;
        if (num == candidate) count++;
        else count--;
    }
    return candidate;
}`
      },
      {
        id: 'w2-stock-buy-sell',
        name: '15. Stock Buy/Sell',
        difficulty: 'Easy',
        pattern: 'Greedy · Minimum-So-Far',
        estimatedTime: '~15 min',
        why: 'Each selling day needs only the cheapest prior buy, reducing O(n^2) pairs to a single O(n) scan.',
        category: 'Core Arrays & Searching',
        summary: 'Given daily stock prices, choose one day to buy and a later day to sell to maximize profit. Return 0 if no positive profit is possible. Example: [7,1,5,3,6,4] -> 5.',
        approach: [
          'Initialize minPrice = Integer.MAX_VALUE and maxProfit = 0.',
          'For each price: if price < minPrice, update minPrice = price.',
          'Else update maxProfit = Math.max(maxProfit, price - minPrice).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n^2) time, O(1) space (Every buy/sell pair)',
        edgeCases: [
          'Single day.',
          'Strictly decreasing prices -> 0.',
          'Strictly increasing prices.',
          'Buy must occur before sell; chronological scan enforces that automatically.'
        ],
        interviewLine: 'For each day I consider selling today, and the best legal buy is the minimum price seen earlier.',
        bruteForceCode: `int maxProfitBrute(int[] prices) {
    int maxProfit = 0;
    for (int i = 0; i < prices.length; i++)
        for (int j = i + 1; j < prices.length; j++)
            maxProfit = Math.max(maxProfit, prices[j] - prices[i]);
    return maxProfit;
}`,
        javaCode: `int maxProfitOptimal(int[] prices) {
    int minPrice = Integer.MAX_VALUE, maxProfit = 0;
    for (int price : prices) {
        if (price < minPrice) minPrice = price;
        else maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`
      },
      {
        id: 'w2-group-anagrams',
        name: '16. Group Anagrams',
        difficulty: 'Medium',
        pattern: 'HashMap / Sorting · Canonical Key',
        estimatedTime: '~20 min',
        why: 'Canonical keys turn grouping into one expected HashMap pass instead of comparing each string against existing groups.',
        category: 'Core Arrays & Searching',
        summary: 'Group an array of strings so all anagrams of each other end up in the same list.',
        approach: [
          'Sort each string\'s characters to create a canonical key.',
          'Use map.computeIfAbsent(key, k -> new ArrayList<>()).add(s).',
          'Return new ArrayList<>(map.values()).'
        ],
        timeComplexity: 'O(n · k log k)',
        spaceComplexity: 'O(n · k)',
        bruteForceComplexity: 'O(n^2 · k) time, O(n · k) space (Compare against existing groups)',
        edgeCases: [
          'Empty input.',
          'Case consistency and character alphabet assumptions.',
          'Use a canonical key for grouping.'
        ],
        interviewLine: 'Sorting each string creates a canonical key so a single HashMap pass groups all anagrams.',
        bruteForceCode: `public List<List<String>> groupAnagramsBrute(String[] strs) {
    List<List<String>> groups = new ArrayList<>();
    for (String s : strs) {
        boolean placed = false;
        for (List<String> group : groups) {
            if (isAnagram(s, group.get(0))) {
                group.add(s); placed = true; break;
            }
        }
        if (!placed) {
            List<String> g = new ArrayList<>();
            g.add(s); groups.add(g);
        }
    }
    return groups;
}

private boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
        javaCode: `public List<List<String>> groupAnagramsOptimal(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}`
      },
      {
        id: 'w2-top-k-frequent',
        name: '17. Top K Frequent Elements',
        difficulty: 'Medium',
        pattern: 'Frequency / Bucket Sort',
        estimatedTime: '~20 min',
        why: 'Frequency is bounded by n, so indexing buckets by frequency avoids O(n log n) comparison sorting.',
        category: 'Core Arrays & Searching',
        summary: 'Given an integer array and k, return the k most frequent elements.',
        approach: [
          'Count frequencies with a HashMap<Integer, Integer>.',
          'Create List<Integer>[] buckets of size nums.length + 1.',
          'Place each key into buckets[freq.get(key)].',
          'Iterate buckets from highest index down until k elements are collected.'
        ],
        timeComplexity: 'O(n) expected',
        spaceComplexity: 'O(n)',
        bruteForceComplexity: 'O(n log n) time, O(n) space (Frequency + sort all distinct keys)',
        edgeCases: [
          'k = 1 or k equals number of distinct values.',
          'Frequency ties can return in any order unless specified.'
        ],
        interviewLine: 'Because frequency is bounded by n, frequency itself can index a bucket, avoiding comparison sorting.',
        bruteForceCode: `public int[] topKFrequentBrute(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums)
        freq.put(n, freq.getOrDefault(n, 0) + 1);

    List<Integer> keys = new ArrayList<>(freq.keySet());
    keys.sort((a, b) -> freq.get(b) - freq.get(a));

    int[] result = new int[k];
    for (int i = 0; i < k; i++) result[i] = keys.get(i);
    return result;
}`,
        javaCode: `public int[] topKFrequentOptimal(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums)
        freq.put(n, freq.getOrDefault(n, 0) + 1);

    List<Integer>[] buckets = new List[nums.length + 1];
    for (int key : freq.keySet()) {
        int count = freq.get(key);
        if (buckets[count] == null) buckets[count] = new ArrayList<>();
        buckets[count].add(key);
    }

    int[] res = new int[k]; int idx = 0;
    for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {
        if (buckets[i] != null)
            for (int num : buckets[i]) {
                res[idx++] = num;
                if (idx == k) break;
            }
    }
    return res;
}`
      },
      {
        id: 'w2-product-except-self',
        name: '18. Product of Array Except Self',
        difficulty: 'Medium',
        pattern: 'Prefix / Suffix',
        estimatedTime: '~20 min',
        why: 'Each element contributes once to a prefix and suffix product without division or extra arrays beyond output.',
        category: 'Core Arrays & Searching',
        summary: 'Return an array where each position holds the product of all other elements — no division allowed.',
        approach: [
          'First pass (left to right): store prefix product of everything to the left in result[i].',
          'Second pass (right to left): maintain a running right product and multiply result[i] *= right, then right *= nums[i].'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) extra beyond the output array',
        bruteForceComplexity: 'O(n^2) time, O(1) extra space (Multiply all other elements per index)',
        edgeCases: [
          'One zero, multiple zeroes, no zeroes.',
          'No division means prefix/suffix products.'
        ],
        interviewLine: 'Two passes compute prefix products and fold in suffix products without division and with O(1) auxiliary space.',
        bruteForceCode: `public int[] productExceptSelfBrute(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    for (int i = 0; i < n; i++) {
        int product = 1;
        for (int j = 0; j < n; j++)
            if (j != i) product *= nums[j];
        result[i] = product;
    }
    return result;
}`,
        javaCode: `public int[] productExceptSelfOptimal(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    result[0] = 1;
    for (int i = 1; i < n; i++)
        result[i] = result[i - 1] * nums[i - 1];

    int right = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= right;
        right *= nums[i];
    }
    return result;
}`
      },
      {
        id: 'w2-merge-intervals',
        name: '19. Merge Intervals',
        difficulty: 'Medium',
        pattern: 'Sort + Sweep',
        estimatedTime: '~20 min',
        why: 'Sorting exposes overlap order so one linear sweep merges intervals instead of O(n^3) repeated rescans.',
        category: 'Core Arrays & Searching',
        summary: 'Merge all overlapping intervals in a list of [start, end] pairs.',
        approach: [
          'Sort intervals by start time: Integer.compare(a[0], b[0]).',
          'Initialize merged list with intervals[0].',
          'For each subsequent interval curr: if curr[0] <= last[1], extend last[1] = Math.max(last[1], curr[1]); else add curr.'
        ],
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        bruteForceComplexity: 'O(n^3) worst time, O(n) space (Repeated overlap scans)',
        edgeCases: [
          'Touching intervals such as [1,2] and [2,3].',
          'Unsorted input.',
          'Nested intervals.'
        ],
        interviewLine: 'Sorting by start time makes overlapping intervals appear next to each other, so a single linear sweep merges them.',
        bruteForceCode: `public List<int[]> mergeBrute(int[][] intervals) {
    List<int[]> result = new ArrayList<>(Arrays.asList(intervals));
    boolean merged = true;
    while (merged) {
        merged = false;
        outer:
        for (int i = 0; i < result.size(); i++) {
            for (int j = i + 1; j < result.size(); j++) {
                int[] a = result.get(i), b = result.get(j);
                if (a[0] <= b[1] && b[0] <= a[1]) {
                    int[] combined = {Math.min(a[0], b[0]), Math.max(a[1], b[1])};
                    result.remove(j); result.remove(i); result.add(combined);
                    merged = true; break outer;
                }
            }
        }
    }
    return result;
}`,
        javaCode: `public int[][] mergeOptimal(int[][] intervals) {
    if (intervals.length <= 1) return intervals;
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();
    merged.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        int[] last = merged.get(merged.size() - 1);
        int[] curr = intervals[i];
        if (curr[0] <= last[1])
            last[1] = Math.max(last[1], curr[1]);
        else merged.add(curr);
    }
    return merged.toArray(new int[0][]);
}`
      }
    ]
  },
  {
    category: 'Hold Off — Reference Only',
    color: '#F59E0B',
    problems: [
      {
        id: 'w2-three-four-sum',
        name: '20. Three Sum / Four Sum',
        difficulty: 'Medium',
        pattern: 'Sort + Two Pointers',
        estimatedTime: '~30 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only for later harder interview prep. Sorting converts the inner search into a linear two-pointer sweep.',
        category: 'Hold Off — Reference Only',
        summary: 'Return all unique triples that sum to zero. Four Sum is the natural extension with one more fixed index; this is reference-only.',
        approach: [
          'Sort the array first.',
          'Fix index i and skip duplicates (i > 0 && nums[i] == nums[i - 1]).',
          'Use two pointers left = i + 1 and right = nums.length - 1 to find pairs summing to -nums[i], skipping duplicates.'
        ],
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1) extra',
        bruteForceComplexity: 'O(n^3) time, O(n^2) space (Triple loop + HashSet deduplication)',
        edgeCases: [
          'Duplicate triples must be removed.',
          'Sort first.',
          'Four Sum adds another fixed index.'
        ],
        bruteForceCode: `public List<List<Integer>> threeSumBrute(int[] nums) {
    List<List<Integer>> out = new ArrayList<>();
    Set<List<Integer>> seen = new HashSet<>();
    for (int i = 0; i < nums.length - 2; i++)
        for (int j = i + 1; j < nums.length - 1; j++)
            for (int k = j + 1; k < nums.length; k++)
                if (nums[i] + nums[j] + nums[k] == 0) {
                    List<Integer> t = Arrays.asList(nums[i], nums[j], nums[k]);
                    t = new ArrayList<>(t); Collections.sort(t);
                    seen.add(t);
                }
    out.addAll(seen); return out;
}`,
        javaCode: `public List<List<Integer>> threeSum(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    Arrays.sort(nums);
    for (int i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int left = i + 1, right = nums.length - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;
                left++; right--;
            } else if (sum < 0) left++; else right--;
        }
    }
    return result;
}`
      },
      {
        id: 'w2-trapping-rain-water',
        name: '21. Trapping Rain Water',
        difficulty: 'Hard',
        pattern: 'Two Pointers',
        estimatedTime: '~30 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only hard two-pointer pattern. Only the smaller boundary side needs to be resolved next.',
        category: 'Hold Off — Reference Only',
        summary: 'Given bar heights, return the total amount of rain water that can be trapped.',
        approach: [
          'The amount above each bar is bounded by min(leftMax, rightMax) - height[i].',
          'Use two pointers left = 0, right = n - 1 and track leftMax, rightMax.',
          'Advance whichever side has the smaller height, accumulating trapped water in O(1) space.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(n) space (Explicit leftMax/rightMax arrays)',
        edgeCases: [
          'Empty / short input.',
          'Boundary bars.',
          'Water is zero on monotonic height sequences.'
        ],
        bruteForceCode: `public int trapBrute(int[] height) {
    int n = height.length, water = 0;
    int[] leftMax = new int[n], rightMax = new int[n];
    for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], height[i - 1]);
    for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], height[i + 1]);
    for (int i = 0; i < n; i++)
        water += Math.max(0, Math.min(leftMax[i], rightMax[i]) - height[i]);
    return water;
}`,
        javaCode: `public int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) leftMax = height[left];
            else water += leftMax - height[left];
            left++;
        } else {
            if (height[right] >= rightMax) rightMax = height[right];
            else water += rightMax - height[right];
            right--;
        }
    }
    return water;
}`
      },
      {
        id: 'w2-next-permutation',
        name: '22. Next Permutation',
        difficulty: 'Medium',
        pattern: 'Pivot + Reverse',
        estimatedTime: '~25 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only permutation pattern. The rightmost improvable pivot gives the smallest next lexicographic order.',
        category: 'Hold Off — Reference Only',
        summary: 'Rearrange numbers into the next lexicographically greater permutation, or the smallest permutation if none exists.',
        approach: [
          'Find the rightmost index i where nums[i] < nums[i + 1].',
          'If i >= 0, find the rightmost index j where nums[j] > nums[i] and swap(nums, i, j).',
          'Reverse the suffix starting at i + 1.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'Super-polynomial time & space (Generate & sort all permutations)',
        edgeCases: [
          'Already descending means wrap to the smallest order.',
          'Duplicate values.',
          'Reverse suffix after the pivot swap.'
        ],
        bruteForceCode: `public void nextPermutationBrute(int[] nums) {
    // Deliberately inefficient reference: generate permutations,
    // sort them lexicographically, then choose the next one.
    List<int[]> all = new ArrayList<>();
    generate(nums, 0, all);
    Arrays.sort(all, (a,b) -> {
        for (int i = 0; i < a.length; i++)
            if (a[i] != b[i]) return Integer.compare(a[i], b[i]);
        return 0;
    });
    // Locate nums and copy the following permutation when present.
}`,
        javaCode: `public void nextPermutation(int[] nums) {
    int i = nums.length - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;
    if (i >= 0) {
        int j = nums.length - 1;
        while (j >= 0 && nums[j] <= nums[i]) j--;
        swap(nums, i, j);
    }
    reverse(nums, i + 1);
}

private void swap(int[] nums, int i, int j) {
    int tmp = nums[i]; nums[i] = nums[j]; nums[j] = tmp;
}

private void reverse(int[] nums, int start) {
    int i = start, j = nums.length - 1;
    while (i < j) swap(nums, i++, j--);
}`
      },
      {
        id: 'w2-rotate-matrix-90',
        name: '23. Rotate Matrix 90 deg',
        difficulty: 'Medium',
        pattern: 'Transpose + Reverse',
        estimatedTime: '~25 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only matrix work. Two in-place transforms reproduce the rotation without a copy.',
        category: 'Hold Off — Reference Only',
        summary: 'Rotate a square matrix 90 deg clockwise in-place.',
        approach: [
          'Transpose the matrix in-place by swapping matrix[i][j] and matrix[j][i] for j >= i.',
          'Reverse each row using two pointers.'
        ],
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n^2) time, O(n^2) space (Allocates a second matrix)',
        edgeCases: [
          'Square matrix required.',
          'Main-diagonal swaps only once.',
          'Reverse each row after transpose.'
        ],
        bruteForceCode: `public void rotateBrute(int[][] matrix) {
    int n = matrix.length;
    int[][] copy = new int[n][n];
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++)
            copy[c][n - 1 - r] = matrix[r][c];
    for (int r = 0; r < n; r++)
        System.arraycopy(copy[r], 0, matrix[r], 0, n);
}`,
        javaCode: `public void rotate(int[][] matrix) {
    int n = matrix.length;
    for (int i = 0; i < n; i++)
        for (int j = i; j < n; j++) {
            int tmp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = tmp;
        }
    for (int i = 0; i < n; i++) {
        int left = 0, right = n - 1;
        while (left < right) {
            int tmp = matrix[i][left];
            matrix[i][left] = matrix[i][right];
            matrix[i][right] = tmp;
            left++; right--;
        }
    }
}`
      },
      {
        id: 'w2-max-product-subarray',
        name: '24. Maximum Product Subarray',
        difficulty: 'Medium',
        pattern: 'Running Min + Max · DP',
        estimatedTime: '~25 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only DP. Negative values can flip the smallest product into the largest.',
        category: 'Hold Off — Reference Only',
        summary: 'Given an integer array, find the contiguous subarray with the largest product.',
        approach: [
          'Track both maxSoFar and minSoFar ending at the current index.',
          'If curr < 0, swap maxSoFar and minSoFar.',
          'Update maxSoFar = Math.max(curr, maxSoFar * curr) and minSoFar = Math.min(curr, minSoFar * curr).',
          'Update result = Math.max(result, maxSoFar).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n^2) time, O(1) space (All subarray products)',
        edgeCases: [
          'Negative values can flip min to max.',
          'Zero resets a product chain.',
          'Track both min and max.'
        ],
        bruteForceCode: `public int maxProductBrute(int[] nums) {
    int best = nums[0];
    for (int i = 0; i < nums.length; i++) {
        int product = 1;
        for (int j = i; j < nums.length; j++) {
            product *= nums[j];
            best = Math.max(best, product);
        }
    }
    return best;
}`,
        javaCode: `public int maxProduct(int[] nums) {
    int maxSoFar = nums[0], minSoFar = nums[0], result = nums[0];
    for (int i = 1; i < nums.length; i++) {
        int curr = nums[i];
        if (curr < 0) {
            int tmp = maxSoFar; maxSoFar = minSoFar; minSoFar = tmp;
        }
        maxSoFar = Math.max(curr, maxSoFar * curr);
        minSoFar = Math.min(curr, minSoFar * curr);
        result = Math.max(result, maxSoFar);
    }
    return result;
}`
      },
      {
        id: 'w2-search-rotated-sorted',
        name: '25. Search in Rotated Sorted Array',
        difficulty: 'Medium',
        pattern: 'Modified Binary Search',
        estimatedTime: '~25 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only binary-search refinement. At every step, at least one half remains sorted.',
        category: 'Hold Off — Reference Only',
        summary: 'Search for a target in a sorted array that has been rotated at an unknown pivot.',
        approach: [
          'Use binary search; if nums[mid] == target, return mid.',
          'Check if left half [left, mid] is sorted (nums[left] <= nums[mid]).',
          'Test whether target lies within the sorted half to discard the other half.'
        ],
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(1) space (Linear scan)',
        edgeCases: [
          'Target at pivot.',
          'Single element.',
          'One half is always sorted in the distinct-value version.'
        ],
        bruteForceCode: `public int searchBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++)
        if (nums[i] == target) return i;
    return -1;
}`,
        javaCode: `public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    return -1;
}`
      },
      {
        id: 'w2-find-min-rotated-sorted',
        name: '26. Find Minimum in Rotated Sorted Array',
        difficulty: 'Medium',
        pattern: 'Pivot Binary Search',
        estimatedTime: '~20 min',
        holdOff: true,
        why: 'HOLD OFF: Reference-only binary search. Each comparison determines which side contains the rotation pivot.',
        category: 'Hold Off — Reference Only',
        summary: 'Find the minimum value in a sorted array rotated at an unknown pivot.',
        approach: [
          'Compare nums[mid] with nums[right].',
          'If nums[mid] > nums[right], pivot lies to the right: left = mid + 1.',
          'Else right = mid; return nums[left] when left == right.'
        ],
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(n) time, O(1) space (Linear scan)',
        edgeCases: [
          'Already sorted array.',
          'Single element.',
          'Compare mid with right boundary.'
        ],
        bruteForceCode: `public int findMinBrute(int[] nums) {
    int min = Integer.MAX_VALUE;
    for (int n : nums) min = Math.min(min, n);
    return min;
}`,
        javaCode: `public int findMin(int[] nums) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] > nums[right]) left = mid + 1;
        else right = mid;
    }
    return nums[left];
}`
      },
      {
        id: 'w2-median-two-sorted',
        name: '27. Median of Two Sorted Arrays',
        difficulty: 'Hard',
        pattern: 'Binary Search on Partition',
        estimatedTime: '~35 min',
        holdOff: true,
        why: 'HOLD OFF: Lowest-priority item in the hold-off set. Binary-searching the partition avoids merging the arrays.',
        category: 'Hold Off — Reference Only',
        summary: 'Find the median of two sorted arrays without merging them; lowest-priority item in this hold-off set.',
        approach: [
          'Ensure nums1 is the smaller array.',
          'Binary search partition index a in [0, m], setting b = (m + n + 1) / 2 - a.',
          'Check l1 <= r2 && l2 <= r1; if satisfied, compute median from max(l1, l2) and min(r1, r2).'
        ],
        timeComplexity: 'O(log min(m, n))',
        spaceComplexity: 'O(1)',
        bruteForceComplexity: 'O(m + n) time, O(m + n) space (Merge then read middle)',
        edgeCases: [
          'One array can be empty.',
          'Partition the smaller array.',
          'Handle even and odd combined lengths.'
        ],
        bruteForceCode: `public double findMedianBrute(int[] a, int[] b) {
    int[] merged = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length)
        merged[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    while (i < a.length) merged[k++] = a[i++];
    while (j < b.length) merged[k++] = b[j++];
    int n = merged.length;
    return n % 2 == 1 ? merged[n/2] : (merged[n/2-1] + merged[n/2]) / 2.0;
}`,
        javaCode: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
    int m = nums1.length, n = nums2.length, left = 0, right = m;
    while (left <= right) {
        int a = (left + right) / 2;
        int b = (m + n + 1) / 2 - a;
        int l1 = a == 0 ? Integer.MIN_VALUE : nums1[a - 1];
        int r1 = a == m ? Integer.MAX_VALUE : nums1[a];
        int l2 = b == 0 ? Integer.MIN_VALUE : nums2[b - 1];
        int r2 = b == n ? Integer.MAX_VALUE : nums2[b];
        if (l1 <= r2 && l2 <= r1) {
            if ((m + n) % 2 == 0) return (Math.max(l1,l2) + Math.min(r1,r2)) / 2.0;
            return Math.max(l1,l2);
        }
        if (l1 > r2) right = a - 1; else left = a + 1;
    }
    return 0.0;
}`
      }
    ]
  }
];
