import type { ProblemCategory } from '@/types';

export const week1Problems: ProblemCategory[] = [
  {
    category: 'Numeric Basics',
    color: '#00D4AA',
    problems: [
      {
        id: 'w1-sum-of-digits',
        name: '01. Sum of Digits',
        difficulty: 'Easy',
        pattern: 'Iterative Modulo & Division / Recursion',
        why: 'Tests fundamental digit extraction using % 10 and / 10, handling negative inputs with Math.abs.',
        category: 'Numeric Basics',
        summary: 'Compute the sum of all digits of a given integer n.',
        approach: [
          'Convert n to non-negative using Math.abs(n).',
          'Loop while n > 0: extract the last digit with n % 10 and add to sum.',
          'Drop the last digit with n /= 10.',
          'Alternatively, solve recursively with base case n == 0.'
        ],
        timeComplexity: 'O(d) — d is the number of digits in n',
        spaceComplexity: 'O(1) iterative, O(d) recursive call stack',
        javaCode: `public int sumDigits(int n) {
    int sum = 0;
    n = Math.abs(n);
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

// Recursive variant — O(d) time, O(d) space
public int sumDigitsRec(int n) {
    if (n == 0) return 0;
    return Math.abs(n % 10) + sumDigitsRec(n / 10);
}`
      },
      {
        id: 'w1-count-digits',
        name: '02. Count Digits',
        difficulty: 'Easy',
        pattern: 'Iterative Division / Logarithmic',
        why: 'Tests edge-case handling for 0 and logarithmic digit counting.',
        category: 'Numeric Basics',
        summary: 'Count the total number of digits in an integer n.',
        approach: [
          'Handle the special case n == 0 by returning 1.',
          'Iterative: divide n by 10 until n becomes 0, incrementing a counter.',
          'Logarithmic: use (int) Math.floor(Math.log10(Math.abs(n))) + 1 for O(1) time.'
        ],
        timeComplexity: 'O(d) iterative, O(1) logarithmic',
        spaceComplexity: 'O(1)',
        javaCode: `public int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n != 0) {
        count++;
        n /= 10;
    }
    return count;
}

// Logarithmic — O(1) time
public int countDigitsLog(int n) {
    if (n == 0) return 1;
    return (int) Math.floor(Math.log10(Math.abs(n))) + 1;
}`
      },
      {
        id: 'w1-prime-number-check',
        name: '03. Prime Number Check',
        difficulty: 'Easy',
        pattern: '6k ± 1 Optimization · O(sqrt(n))',
        why: 'Tests number theory optimization beyond naive O(n) trial division.',
        category: 'Numeric Basics',
        summary: 'Determine whether a given integer n is a prime number.',
        approach: [
          'Numbers <= 1 are not prime; 2 and 3 are prime.',
          'Eliminate multiples of 2 and 3 immediately.',
          'Check divisors of the form 6k - 1 and 6k + 1 up to sqrt(n) (i * i <= n, stepping by 6).'
        ],
        timeComplexity: 'O(sqrt(n))',
        spaceComplexity: 'O(1)',
        javaCode: `public boolean isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}`
      },
      {
        id: 'w1-reverse-number',
        name: '04. Reverse a Number',
        difficulty: 'Easy',
        pattern: 'Iterative Digit Rebuilding',
        why: 'Core building block for numeric palindrome and digit manipulation problems.',
        category: 'Numeric Basics',
        summary: 'Reverse the digits of an integer n.',
        approach: [
          'Initialize reversed = 0.',
          'While n != 0, extract digit = n % 10.',
          'Update reversed = reversed * 10 + digit and divide n /= 10.'
        ],
        timeComplexity: 'O(d) — d is the number of digits',
        spaceComplexity: 'O(1)',
        javaCode: `public int reverseNumber(int n) {
    int reversed = 0;
    while (n != 0) {
        int digit = n % 10;
        reversed = reversed * 10 + digit;
        n /= 10;
    }
    return reversed;
}`
      },
      {
        id: 'w1-palindrome-number',
        name: '05. Palindrome Number',
        difficulty: 'Easy',
        pattern: 'Compare with Reversed',
        why: 'Tests negative-number edge cases and reversing without string conversion.',
        category: 'Numeric Basics',
        summary: 'Check if an integer n reads the same forward and backward.',
        approach: [
          'Return false immediately if n < 0 (negatives are not palindromes).',
          'Save original = n and reverse the digits of n.',
          'Return original == reversed.'
        ],
        timeComplexity: 'O(d) — d is the number of digits',
        spaceComplexity: 'O(1)',
        javaCode: `public boolean isPalindrome(int n) {
    if (n < 0) return false; // Negatives are not palindromes
    int original = n;
    int reversed = 0;
    while (n != 0) {
        reversed = reversed * 10 + n % 10;
        n /= 10;
    }
    return original == reversed;
}`
      },
      {
        id: 'w1-gcd-hcf',
        name: '06. GCD / HCF',
        difficulty: 'Easy',
        pattern: 'Euclidean Algorithm · Recursive + Iterative',
        why: 'Fundamental math algorithm used in fraction reduction, LCM, and array problems.',
        category: 'Numeric Basics',
        summary: 'Find the Greatest Common Divisor (Highest Common Factor) of two integers a and b.',
        approach: [
          'Use Euclidean algorithm: gcd(a, b) = gcd(b, a % b) until b == 0.',
          'Base case: when b == 0, return a.',
          'Iterative variant avoids recursion stack.'
        ],
        timeComplexity: 'O(log(min(a, b)))',
        spaceComplexity: 'O(1) iterative, O(log(min(a, b))) recursive',
        javaCode: `public int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

// Iterative variant
public int gcdIterative(int a, int b) {
    while (b != 0) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}`
      },
      {
        id: 'w1-lcm',
        name: '07. LCM',
        difficulty: 'Easy',
        pattern: 'Derived from GCD',
        why: 'Shows how LCM relates directly to GCD via (a * b) / gcd(a, b).',
        category: 'Numeric Basics',
        summary: 'Compute the Least Common Multiple of two integers a and b.',
        approach: [
          'Use the identity lcm(a, b) = (a * b) / gcd(a, b).',
          'Compute gcd(a, b) using the Euclidean algorithm.'
        ],
        timeComplexity: 'O(log(min(a, b)))',
        spaceComplexity: 'O(1) with iterative GCD',
        javaCode: `public int lcm(int a, int b) {
    return (a * b) / gcd(a, b);
}`
      },
      {
        id: 'w1-armstrong-number',
        name: '08. Armstrong Number',
        difficulty: 'Easy',
        pattern: 'Digit Power Sum',
        why: 'Combines digit counting with digit-by-digit power accumulation.',
        category: 'Numeric Basics',
        summary: 'Check if a number equals the sum of its digits each raised to the power of the total number of digits.',
        approach: [
          'Count the number of digits using Math.floor(Math.log10(n)) + 1.',
          'Extract each digit with n % 10 and add Math.pow(digit, digits) to sum.',
          'Compare sum with the original number.'
        ],
        timeComplexity: 'O(d) — d is the number of digits',
        spaceComplexity: 'O(1)',
        javaCode: `public boolean isArmstrong(int n) {
    int original = n;
    int sum = 0;
    int digits = (int) Math.floor(Math.log10(n)) + 1;
    while (n > 0) {
        int digit = n % 10;
        sum += Math.pow(digit, digits);
        n /= 10;
    }
    return sum == original;
}`
      },
      {
        id: 'w1-factorial',
        name: '09. Factorial',
        difficulty: 'Easy',
        pattern: 'Iterative + Recursive',
        why: 'Classic recursion vs iteration comparison using long to reduce overflow risk.',
        category: 'Numeric Basics',
        summary: 'Compute n! (the product of all positive integers up to n).',
        approach: [
          'Iterative: multiply fact from 1 to n in a loop.',
          'Recursive: base case n == 0 || n == 1 returns 1; otherwise return n * factorialRec(n - 1).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) iterative, O(n) recursive',
        javaCode: `public long factorial(int n) {
    long fact = 1;
    for (int i = 1; i <= n; i++) fact *= i;
    return fact;
}

// Recursive variant
public long factorialRec(int n) {
    if (n == 0 || n == 1) return 1;
    return n * factorialRec(n - 1);
}`
      },
      {
        id: 'w1-fibonacci-series',
        name: '10. Fibonacci Series',
        difficulty: 'Easy',
        pattern: 'Iterative O(n) + Memoized DP',
        why: 'Demonstrates eliminating exponential recursion via iterative state or memoization.',
        category: 'Numeric Basics',
        summary: 'Compute the nth Fibonacci number using iterative O(1) space or top-down memoization.',
        approach: [
          'Handle base cases n <= 1.',
          'Iterative: maintain two previous values a and b, advancing up to n.',
          'Memoized DP: cache computed values in a Map<Integer, Integer> to avoid redundant subproblems.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) iterative, O(n) memoized',
        javaCode: `public int fibIterative(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1, sum = 0;
    for (int i = 2; i <= n; i++) {
        sum = a + b;
        a = b;
        b = sum;
    }
    return sum;
}

// DP / Memoization — O(N) time, O(N) space
public int fibMemo(int n, Map<Integer, Integer> memo) {
    if (n <= 1) return n;
    if (memo.containsKey(n)) return memo.get(n);
    int result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    memo.put(n, result);
    return result;
}`
      }
    ]
  },
  {
    category: 'String Problems',
    color: '#3B82F6',
    problems: [
      {
        id: 'w1-reverse-string',
        name: '11. Reverse a String',
        difficulty: 'Easy',
        pattern: 'StringBuilder + Two Pointers',
        why: 'Shows both standard library usage and manual in-place two-pointer char array swapping.',
        category: 'String Problems',
        summary: 'Reverse the characters of a given string s.',
        approach: [
          'Built-in: wrap in StringBuilder(s).reverse().toString().',
          'Two pointers: convert s to char[], swap left and right while left < right, and return new String(chars).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public String reverseStr(String s) {
    return new StringBuilder(s).reverse().toString();
}

// Two pointers — in-place on char array
public String reverseTwoPointers(String s) {
    char[] chars = s.toCharArray();
    int left = 0, right = chars.length - 1;
    while (left < right) {
        char temp = chars[left];
        chars[left++] = chars[right];
        chars[right--] = temp;
    }
    return new String(chars);
}`
      },
      {
        id: 'w1-reverse-words',
        name: '12. Reverse Words in a String',
        difficulty: 'Easy',
        pattern: 'Split + Rebuild',
        why: 'Tests whitespace trimming, regex splitting on \\s+, and StringBuilder assembly.',
        category: 'String Problems',
        summary: 'Reverse the order of words in a string while normalizing extra whitespace.',
        approach: [
          'Trim leading/trailing spaces and split on "\\s+".',
          'Iterate words from the end to index 0, appending to a StringBuilder with single spaces between words.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public String reverseWords(String s) {
    String[] words = s.trim().split("\\\\s+");
    StringBuilder sb = new StringBuilder();
    for (int i = words.length - 1; i >= 0; i--) {
        sb.append(words[i]);
        if (i != 0) sb.append(" ");
    }
    return sb.toString();
}`
      },
      {
        id: 'w1-string-palindrome',
        name: '13. String Palindrome',
        difficulty: 'Easy',
        pattern: 'Two Pointers',
        why: 'Classic O(1) extra space two-pointer symmetry check.',
        category: 'String Problems',
        summary: 'Check whether a string s is a palindrome.',
        approach: [
          'Initialize left = 0 and right = s.length() - 1.',
          'While left < right, compare s.charAt(left) and s.charAt(right).',
          'Return false on mismatch; otherwise move pointers inward and return true at the end.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        javaCode: `public boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            return false;
        }
        left++; right--;
    }
    return true;
}`
      },
      {
        id: 'w1-count-occurrences',
        name: '14. Count Occurrences of a Character',
        difficulty: 'Easy',
        pattern: 'Linear Scan',
        why: 'Basic string traversal and character comparison.',
        category: 'String Problems',
        summary: 'Count how many times a target character appears in a string s.',
        approach: [
          'Initialize count = 0.',
          'Iterate through s.toCharArray() and increment count whenever c == target.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) for toCharArray() (or O(1) with charAt)',
        javaCode: `public int countOccurrences(String s, char target) {
    int count = 0;
    for (char c : s.toCharArray()) {
        if (c == target) count++;
    }
    return count;
}`
      },
      {
        id: 'w1-char-frequency',
        name: '15. Character Frequency Count',
        difficulty: 'Easy',
        pattern: 'LinkedHashMap Frequency',
        why: 'Preserves insertion order while counting character occurrences.',
        category: 'String Problems',
        summary: 'Build a frequency map of every character in a string s.',
        approach: [
          'Create a LinkedHashMap<Character, Integer> to preserve first-seen order.',
          'For each character, update freq.put(c, freq.getOrDefault(c, 0) + 1).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) — k is distinct characters',
        javaCode: `public Map<Character, Integer> charFrequency(String s) {
    Map<Character, Integer> freq = new LinkedHashMap<>();
    for (char c : s.toCharArray()) {
        freq.put(c, freq.getOrDefault(c, 0) + 1);
    }
    return freq;
}`
      },
      {
        id: 'w1-string-compression',
        name: '16. String Compression',
        difficulty: 'Easy',
        pattern: 'Run-Length Encoding',
        why: 'Tests boundary handling on the final run (i <= s.length()).',
        category: 'String Problems',
        summary: 'Compress consecutive repeated characters into character + count (e.g. AABBCCC -> A2B2C3).',
        approach: [
          'Return "" if s is null or empty.',
          'Maintain a count starting at 1 and loop i from 1 to s.length() inclusive.',
          'If i < s.length() and s.charAt(i) == s.charAt(i - 1), increment count.',
          'Otherwise append s.charAt(i - 1) and count to StringBuilder, and reset count = 1.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public String compressString(String s) {
    if (s == null || s.length() == 0) return "";
    StringBuilder sb = new StringBuilder();
    int count = 1;
    for (int i = 1; i <= s.length(); i++) {
        if (i < s.length() && s.charAt(i) == s.charAt(i - 1)) {
            count++;
        } else {
            sb.append(s.charAt(i - 1)).append(count);
            count = 1; // Reset count for next character
        }
    }
    return sb.toString();
}`
      },
      {
        id: 'w1-check-anagram',
        name: '17. Check Anagram',
        difficulty: 'Easy',
        pattern: 'Frequency Array · O(n)',
        why: 'Uses a fixed 26-letter array instead of O(n log n) sorting.',
        category: 'String Problems',
        summary: 'Check if two lowercase strings s and t are anagrams of each other.',
        approach: [
          'Return false if lengths differ.',
          'Use int[26]: increment for s.charAt(i) and decrement for t.charAt(i).',
          'Verify all 26 counts are 0.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) — fixed 26-element array',
        javaCode: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}`
      },
      {
        id: 'w1-string-rotation',
        name: '18. Check String Rotation',
        difficulty: 'Easy',
        pattern: 'Concat + Contains Trick',
        why: 'Classic string insight: every rotation of s1 is a substring of s1 + s1.',
        category: 'String Problems',
        summary: 'Determine if string s2 is a rotation of string s1.',
        approach: [
          'Check that s1.length() == s2.length().',
          'Concatenate s1 + s1 and check if it contains s2.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public boolean isRotation(String s1, String s2) {
    if (s1.length() != s2.length()) return false;
    String combined = s1 + s1;
    return combined.contains(s2);
}`
      },
      {
        id: 'w1-well-formed-brackets',
        name: '19. Well-Formed String (Balanced Brackets)',
        difficulty: 'Easy',
        pattern: 'Stack-Based Matching',
        why: 'Tests Deque<Character> stack discipline and bracket pair mapping.',
        category: 'String Problems',
        summary: 'Verify that all (), [], and {} brackets in string s are properly opened and closed.',
        approach: [
          'Use an ArrayDeque as a stack and a Map of closing-to-opening brackets.',
          'Push opening brackets onto the stack.',
          'On closing brackets, ensure stack is non-empty and top matches the expected opening bracket.',
          'Return stack.isEmpty() at the end.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public boolean isWellFormed(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{');
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else if (pairs.containsKey(c)) {
            if (stack.isEmpty() || stack.pop() != pairs.get(c)) {
                return false;
            }
        }
    }
    return stack.isEmpty();
}`
      },
      {
        id: 'w1-find-duplicates',
        name: '20. Find Duplicate Characters',
        difficulty: 'Easy',
        pattern: 'HashMap Frequency',
        why: 'Practices Map.Entry iteration and filtering counts > 1.',
        category: 'String Problems',
        summary: 'Print all characters that appear more than once in string s along with their counts.',
        approach: [
          'Count character frequencies in a HashMap<Character, Integer>.',
          'Iterate through counts.entrySet() and print entries where value > 1.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) — k is distinct characters',
        javaCode: `public void printDuplicates(String s) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char c : s.toCharArray()) {
        counts.put(c, counts.getOrDefault(c, 0) + 1);
    }
    for (Map.Entry<Character, Integer> entry : counts.entrySet()) {
        if (entry.getValue() > 1) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
    }
}`
      },
      {
        id: 'w1-first-non-repeating',
        name: '21. First Non-Repeating Character',
        difficulty: 'Easy',
        pattern: 'Frequency Array · Two Pass',
        why: 'Two-pass pattern: first pass counts frequencies, second pass finds the earliest index with count 1.',
        category: 'String Problems',
        summary: 'Find the index of the first character in s that appears only once; return -1 if none exists.',
        approach: [
          'Create int[256] frequency array for extended ASCII.',
          'First pass: increment freq[c] for each character.',
          'Second pass: return the first index i where freq[s.charAt(i)] == 1, or -1 if none.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) — fixed 256-element array',
        javaCode: `public int firstUniqChar(String s) {
    int[] freq = new int[256]; // Extended ASCII
    for (char c : s.toCharArray()) {
        freq[c]++;
    }
    for (int i = 0; i < s.length(); i++) {
        if (freq[s.charAt(i)] == 1) {
            return i; // Return index
        }
    }
    return -1;
}`
      },
      {
        id: 'w1-all-substrings',
        name: '22. Print All Substrings',
        difficulty: 'Easy',
        pattern: 'Nested Loop · O(n^2)',
        why: 'Demonstrates substring index bounds [i, j) with j from i + 1 to s.length().',
        category: 'String Problems',
        summary: 'Generate and return all non-empty substrings of string s.',
        approach: [
          'Use outer loop i from 0 to s.length() - 1.',
          'Use inner loop j from i + 1 to s.length() inclusive.',
          'Add s.substring(i, j) to the result list.'
        ],
        timeComplexity: 'O(n^2) substrings (O(n^3) total characters copied)',
        spaceComplexity: 'O(n^2) output list',
        javaCode: `public List<String> allSubstrings(String s) {
    List<String> result = new ArrayList<>();
    for (int i = 0; i < s.length(); i++) {
        for (int j = i + 1; j <= s.length(); j++) {
            result.add(s.substring(i, j));
        }
    }
    return result;
}`
      },
      {
        id: 'w1-pangram-check',
        name: '23. Pangram Check',
        difficulty: 'Easy',
        pattern: 'Boolean Array of 26 Letters',
        why: 'Tracks unique alphabet coverage in a single pass with a boolean[26] array.',
        category: 'String Problems',
        summary: 'Check if a sentence contains every letter of the English alphabet at least once.',
        approach: [
          'Create boolean[26] seen and counter = 0.',
          'Convert string to lowercase and iterate characters.',
          'For letters a-z not yet seen, mark seen[c - \'a\'] = true and increment count.',
          'Return count == 26.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) — fixed 26-element boolean array',
        javaCode: `public boolean isPangram(String s) {
    boolean[] seen = new boolean[26];
    int count = 0;
    for (char c : s.toLowerCase().toCharArray()) {
        if (c >= 'a' && c <= 'z' && !seen[c - 'a']) {
            seen[c - 'a'] = true;
            count++;
        }
    }
    return count == 26;
}`
      },
      {
        id: 'w1-longest-substring-unique',
        name: '24. Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        pattern: 'Sliding Window · O(n)',
        why: 'Key variable-size sliding window problem testing window shrinking on duplicate detection.',
        category: 'String Problems',
        summary: 'Find the length of the longest substring without duplicate characters.',
        approach: [
          'Maintain a Set<Character> window and left = 0, maxLength = 0.',
          'Expand right across the string.',
          'While window contains s.charAt(right), remove s.charAt(left) and increment left.',
          'Add s.charAt(right) and update maxLength = Math.max(maxLength, right - left + 1).'
        ],
        timeComplexity: 'O(n) — each character enters and leaves the window at most once',
        spaceComplexity: 'O(min(n, alphabet))',
        javaCode: `public int lengthOfLongestSubstring(String s) {
    Set<Character> window = new HashSet<>();
    int left = 0, maxLength = 0;
    for (int right = 0; right < s.length(); right++) {
        while (window.contains(s.charAt(right))) {
            window.remove(s.charAt(left));
            left++;
        }
        window.add(s.charAt(right));
        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}`
      }
    ]
  },
  {
    category: 'Pattern Printing',
    color: '#A855F7',
    problems: [
      {
        id: 'w1-solid-hollow-square',
        name: '25. Solid Square & Hollow Square',
        difficulty: 'Easy',
        pattern: 'Nested Loop',
        why: 'Builds 2D loop control and boundary-condition thinking (i == 0, i == n - 1, j == 0, j == n - 1).',
        category: 'Pattern Printing',
        summary: 'Print an n x n solid square and hollow square of asterisks.',
        approach: [
          'Solid square: outer loop i from 0 to n - 1, inner loop j from 0 to n - 1 printing "* ".',
          'Hollow square: print "* " only on borders (i == 0 || i == n - 1 || j == 0 || j == n - 1), otherwise print spaces.'
        ],
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        javaCode: `public void printSolidSquare(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            System.out.print("* ");
        }
        System.out.println();
    }
}

public void printHollowSquare(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) {
                System.out.print("* ");
            } else {
                System.out.print("  ");
            }
        }
        System.out.println();
    }
}`
      },
      {
        id: 'w1-pyramid-diamond',
        name: '26. Pyramid & Diamond Pattern',
        difficulty: 'Easy',
        pattern: 'Nested Loop',
        why: 'Tests coordinating leading spaces (n - i) and odd star counts (2 * i - 1).',
        category: 'Pattern Printing',
        summary: 'Print a centered pyramid of height n and a symmetric diamond pattern.',
        approach: [
          'Pyramid: for row i from 1 to n, print (n - i) spaces followed by (2 * i - 1) stars.',
          'Diamond: call printPyramid(n) for the top half, then loop i from n - 1 down to 1 for the inverted bottom half.'
        ],
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        javaCode: `public void printPyramid(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i; j++) System.out.print(" ");
        for (int k = 1; k <= 2 * i - 1; k++) System.out.print("*");
        System.out.println();
    }
}

public void printDiamond(int n) {
    printPyramid(n); // Top half
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 1; j <= n - i; j++) System.out.print(" ");
        for (int k = 1; k <= 2 * i - 1; k++) System.out.print("*");
        System.out.println();
    }
}`
      }
    ]
  }
];
