import type { ProblemCategory } from '@/types';

export const week3Problems: ProblemCategory[] = [
  {
    category: 'Day 1 — Linked List Foundations',
    color: '#00D4AA',
    problems: [
      {
        id: 'w3-implement-singly-ll',
        name: '01. Implement Singly Linked List',
        difficulty: 'Easy',
        pattern: 'Basic Node + Append',
        why: 'Builds the ListNode structure and head/tail traversal needed for all linked list problems.',
        category: 'Day 1 — Linked List Foundations',
        summary: 'Implement a ListNode class and a SinglyLinkedList supporting append(val) and printList().',
        approach: [
          'Define ListNode with int val and ListNode next.',
          'For append: if head == null, set head = newNode; otherwise walk to curr.next == null and attach newNode.',
          'For printList: traverse from head until null, printing each value.'
        ],
        timeComplexity: 'O(n) for append & print',
        spaceComplexity: 'O(1) auxiliary per operation',
        javaCode: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class SinglyLinkedList {
    ListNode head;

    public void append(int val) {
        ListNode newNode = new ListNode(val);
        if (head == null) {
            head = newNode;
            return;
        }
        ListNode curr = head;
        while (curr.next != null) curr = curr.next;
        curr.next = newNode;
    }

    public void printList() {
        ListNode curr = head;
        while (curr != null) {
            System.out.print(curr.val + " -> ");
            curr = curr.next;
        }
        System.out.println("null");
    }
}`
      },
      {
        id: 'w3-reverse-singly-ll',
        name: '02. Reverse a Singly Linked List',
        difficulty: 'Easy',
        pattern: 'Iterative Three Pointers + Recursive',
        why: 'Most frequently asked linked-list pointer manipulation pattern.',
        category: 'Day 1 — Linked List Foundations',
        summary: 'Reverse a singly linked list iteratively in O(1) space and recursively.',
        approach: [
          'Iterative: maintain prev = null and current = head.',
          'Save next = current.next, point current.next = prev, then advance prev = current and current = next.',
          'Recursive: reverse head.next, then set head.next.next = head and head.next = null.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) iterative, O(n) recursive call stack',
        javaCode: `public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode current = head;

    while (current != null) {
        ListNode next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

// Recursive
public ListNode reverseListRec(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode newHead = reverseListRec(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}`
      },
      {
        id: 'w3-find-middle-node',
        name: '03. Find Middle Node',
        difficulty: 'Easy',
        pattern: 'Slow & Fast Pointers · O(n)',
        why: 'Classic tortoise-and-hare technique to find the midpoint in a single pass.',
        category: 'Day 1 — Linked List Foundations',
        summary: 'Return the middle node of a singly linked list (for even length, return the second middle node).',
        approach: [
          'Initialize slow = head and fast = head.',
          'While fast != null && fast.next != null, move slow by 1 and fast by 2.',
          'When fast reaches the end, slow points to the middle node.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        javaCode: `public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow; // for even length, this is the second middle node
}`
      },
      {
        id: 'w3-delete-node-by-value',
        name: '04. Delete Node by Value',
        difficulty: 'Easy',
        pattern: 'Dummy Node + Traverse & Unlink · O(n)',
        why: 'Demonstrates using a dummy head node to handle deleting the head cleanly without special cases.',
        category: 'Day 1 — Linked List Foundations',
        summary: 'Delete the first node in a singly linked list whose value equals val.',
        approach: [
          'Create dummy = new ListNode(-1) pointing to head.',
          'Maintain prev = dummy and curr = head.',
          'When curr.val == val, set prev.next = curr.next and break.',
          'Return dummy.next.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        javaCode: `public ListNode deleteByValue(ListNode head, int val) {
    ListNode dummy = new ListNode(-1);
    dummy.next = head;
    ListNode prev = dummy, curr = head;

    while (curr != null) {
        if (curr.val == val) {
            prev.next = curr.next;
            break; // remove only the first match
        }
        prev = curr;
        curr = curr.next;
    }
    return dummy.next;
}`
      },
      {
        id: 'w3-merge-two-sorted-ll',
        name: '05. Merge Two Sorted Linked Lists',
        difficulty: 'Easy',
        pattern: 'Dummy Node Merge · O(n + m)',
        why: 'Foundation for merge sort on linked lists and K-way list merging.',
        category: 'Day 1 — Linked List Foundations',
        summary: 'Merge two sorted linked lists l1 and l2 into a single sorted linked list.',
        approach: [
          'Create dummy = new ListNode(-1) and tail = dummy.',
          'While l1 != null && l2 != null, attach the smaller node to tail.next and advance.',
          'Attach the remaining non-null list and return dummy.next.'
        ],
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(1)',
        javaCode: `public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(-1);
    ListNode tail = dummy;

    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }
    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`
      }
    ]
  },
  {
    category: 'Day 2 — Linked List + Stack/Queue',
    color: '#3B82F6',
    problems: [
      {
        id: 'w3-detect-loop-ll',
        name: '06. Detect Loop in a Linked List',
        difficulty: 'Easy',
        pattern: "Floyd's Cycle Detection · O(n) time, O(1) space",
        why: 'Detects cycles in O(1) space without a HashSet of visited nodes.',
        category: 'Day 2 — Linked List + Stack/Queue',
        summary: 'Determine if a singly linked list contains a cycle.',
        approach: [
          'If head == null, return false.',
          'Advance slow by 1 and fast by 2 while fast != null && fast.next != null.',
          'If slow == fast, a cycle exists (return true); if fast reaches null, return false.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        javaCode: `public boolean hasCycle(ListNode head) {
    if (head == null) return false;
    ListNode slow = head, fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true; // pointers met -> cycle exists
    }
    return false; // fast reached the end -> no cycle
}`
      },
      {
        id: 'w3-stack-using-array',
        name: '07. Implement Stack using Array',
        difficulty: 'Easy',
        pattern: 'Fixed Array + Top Pointer',
        why: 'Tests LIFO invariants, overflow, and underflow boundary checks.',
        category: 'Day 2 — Linked List + Stack/Queue',
        summary: 'Implement a fixed-capacity stack supporting push, pop, peek, and isEmpty.',
        approach: [
          'Back the stack with int[] data and top = -1.',
          'push: guard against top == data.length - 1, then data[++top] = val.',
          'pop: guard against isEmpty(), then return data[top--].',
          'peek: guard against isEmpty(), then return data[top].'
        ],
        timeComplexity: 'O(1) all operations',
        spaceComplexity: 'O(capacity)',
        javaCode: `public class ArrayStack {
    private int[] data;
    private int top;

    public ArrayStack(int capacity) {
        data = new int[capacity];
        top = -1;
    }

    public void push(int val) {
        if (top == data.length - 1) throw new RuntimeException("Stack overflow");
        data[++top] = val;
    }

    public int pop() {
        if (isEmpty()) throw new RuntimeException("Stack underflow");
        return data[top--];
    }

    public int peek() {
        if (isEmpty()) throw new RuntimeException("Stack is empty");
        return data[top];
    }

    public boolean isEmpty() { return top == -1; }
}`
      },
      {
        id: 'w3-queue-using-array',
        name: '08. Implement Queue using Array',
        difficulty: 'Easy',
        pattern: 'Front/Rear Indices · Linear (Non-Circular)',
        why: 'Establishes FIFO queue mechanics before introducing circular wrap-around.',
        category: 'Day 2 — Linked List + Stack/Queue',
        summary: 'Implement a linear array-backed queue with enqueue, dequeue, and isEmpty.',
        approach: [
          'Track front = 0, rear = -1, and size = 0.',
          'enqueue: check size == data.length, then data[++rear] = val and size++.',
          'dequeue: check isEmpty(), then read data[front++], decrement size, and return.'
        ],
        timeComplexity: 'O(1) all operations',
        spaceComplexity: 'O(capacity)',
        javaCode: `public class ArrayQueue {
    private int[] data;
    private int front, rear, size;

    public ArrayQueue(int capacity) {
        data = new int[capacity];
        front = 0; rear = -1; size = 0;
    }

    public void enqueue(int val) {
        if (size == data.length) throw new RuntimeException("Queue is full");
        data[++rear] = val;
        size++;
    }

    public int dequeue() {
        if (isEmpty()) throw new RuntimeException("Queue is empty");
        int val = data[front++];
        size--;
        return val;
    }

    public boolean isEmpty() { return size == 0; }
}`
      },
      {
        id: 'w3-circular-queue',
        name: '09. Implement Circular Queue',
        difficulty: 'Medium',
        pattern: 'Fixed Array · Modulo Wrap-Around',
        why: 'Reuses freed slots at the front of the array via modulo arithmetic.',
        category: 'Day 2 — Linked List + Stack/Queue',
        summary: 'Implement a circular queue using a fixed-size array with modulo wrap-around.',
        approach: [
          'Maintain front = 0, rear = -1, size = 0, and capacity.',
          'enqueue: rear = (rear + 1) % capacity, store data[rear] = val, increment size.',
          'dequeue: read data[front], front = (front + 1) % capacity, decrement size.'
        ],
        timeComplexity: 'O(1) all operations',
        spaceComplexity: 'O(capacity)',
        javaCode: `public class CircularQueue {
    private int[] data;
    private int front, rear, size, capacity;

    public CircularQueue(int capacity) {
        this.capacity = capacity;
        data = new int[capacity];
        front = 0; rear = -1; size = 0;
    }

    public void enqueue(int val) {
        if (size == capacity) throw new RuntimeException("Queue is full");
        rear = (rear + 1) % capacity;
        data[rear] = val;
        size++;
    }

    public int dequeue() {
        if (isEmpty()) throw new RuntimeException("Queue is empty");
        int val = data[front];
        front = (front + 1) % capacity;
        size--;
        return val;
    }

    public boolean isEmpty() { return size == 0; }
}`
      },
      {
        id: 'w3-stack-using-queue',
        name: '10. Implement Stack using Queue',
        difficulty: 'Easy',
        pattern: 'Single Queue · Rotate After Push · push O(n), pop O(1)',
        why: 'Classic adapter pattern showing how rotation converts FIFO into LIFO.',
        category: 'Day 2 — Linked List + Stack/Queue',
        summary: 'Implement a LIFO stack using a single FIFO queue.',
        approach: [
          'On push(val): add val to queue, then rotate the previous queue.size() - 1 elements from front to back.',
          'This places the newest element at the front so pop() and top() are O(1).'
        ],
        timeComplexity: 'push O(n), pop/top/isEmpty O(1)',
        spaceComplexity: 'O(n)',
        javaCode: `public class StackUsingQueue {
    private Queue<Integer> queue = new LinkedList<>();

    public void push(int val) {
        queue.add(val);
        // rotate so the new element ends up at the front
        for (int i = 0; i < queue.size() - 1; i++) {
            queue.add(queue.poll());
        }
    }

    public int pop() {
        return queue.poll();
    }

    public int top() {
        return queue.peek();
    }

    public boolean isEmpty() { return queue.isEmpty(); }
}`
      }
    ]
  },
  {
    category: 'Day 3 — Stack/Queue + Matrix',
    color: '#A855F7',
    problems: [
      {
        id: 'w3-queue-using-stack',
        name: '11. Implement Queue using Stack',
        difficulty: 'Easy',
        pattern: 'Two Stacks · In & Out · amortized O(1)',
        why: 'Classic amortized O(1) design question in backend interviews.',
        category: 'Day 3 — Stack/Queue + Matrix',
        summary: 'Implement a FIFO queue using two stacks (inStack and outStack).',
        approach: [
          'enqueue(val): push onto inStack in O(1).',
          'dequeue(): if outStack is empty, pour all elements from inStack into outStack (reversing order), then pop outStack.',
          'Each element moves at most once from inStack to outStack, giving amortized O(1).'
        ],
        timeComplexity: 'enqueue O(1), dequeue amortized O(1)',
        spaceComplexity: 'O(n)',
        javaCode: `public class QueueUsingStack {
    private Deque<Integer> inStack = new ArrayDeque<>();
    private Deque<Integer> outStack = new ArrayDeque<>();

    public void enqueue(int val) {
        inStack.push(val);
    }

    public int dequeue() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) {
                outStack.push(inStack.pop());
            }
        }
        return outStack.pop();
    }

    public boolean isEmpty() {
        return inStack.isEmpty() && outStack.isEmpty();
    }
}`
      },
      {
        id: 'w3-reverse-queue-stack',
        name: '12. Reverse a Queue Using a Stack',
        difficulty: 'Easy',
        pattern: 'Drain into Stack, Refill Queue · O(n)',
        why: 'Demonstrates LIFO reversal of a FIFO structure.',
        category: 'Day 3 — Stack/Queue + Matrix',
        summary: 'Reverse the order of elements in a queue using an auxiliary stack.',
        approach: [
          'Poll all elements from the queue and push them onto an ArrayDeque stack.',
          'Pop all elements from the stack and add them back to the queue.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public Queue<Integer> reverseQueue(Queue<Integer> queue) {
    Deque<Integer> stack = new ArrayDeque<>();
    while (!queue.isEmpty()) {
        stack.push(queue.poll());
    }
    while (!stack.isEmpty()) {
        queue.add(stack.pop());
    }
    return queue;
}`
      },
      {
        id: 'w3-valid-parentheses',
        name: '13. Valid Parentheses',
        difficulty: 'Easy',
        pattern: 'Stack Matching · O(n)',
        why: 'Essential stack matching problem for expression and syntax validation.',
        category: 'Day 3 — Stack/Queue + Matrix',
        summary: 'Determine if an input string containing (), [], and {} brackets is valid.',
        approach: [
          'Push opening brackets onto an ArrayDeque stack.',
          'On closing brackets, check that stack is non-empty and stack.pop() matches pairs.get(c).',
          'Return stack.isEmpty().'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        javaCode: `public boolean isValid(String s) {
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
        id: 'w3-min-stack',
        name: '14. Min Stack',
        difficulty: 'Medium',
        pattern: 'Stack + Auxiliary Min-Tracking Stack · O(1) all ops',
        why: 'Shows how a synchronized auxiliary stack maintains running minimum in O(1).',
        category: 'Day 3 — Stack/Queue + Matrix',
        summary: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant O(1) time.',
        approach: [
          'Maintain a main stack and an auxiliary minStack.',
          'On push(val): always push to stack; push to minStack if minStack.isEmpty() || val <= minStack.peek().',
          'On pop(): pop stack, and if popped value equals minStack.peek(), pop minStack as well.'
        ],
        timeComplexity: 'O(1) all operations',
        spaceComplexity: 'O(n)',
        javaCode: `public class MinStack {
    private Deque<Integer> stack = new ArrayDeque<>();
    private Deque<Integer> minStack = new ArrayDeque<>();

    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }

    public void pop() {
        int val = stack.pop();
        if (val == minStack.peek()) {
            minStack.pop();
        }
    }

    public int top() {
        return stack.peek();
    }

    public int getMin() {
        return minStack.peek();
    }
}`
      },
      {
        id: 'w3-matrix-addition',
        name: '15. Matrix Addition',
        difficulty: 'Easy',
        pattern: 'Element-Wise Sum · O(rows × cols)',
        why: 'Warm-up for 2D array indexing before matrix multiplication and traversal.',
        category: 'Day 3 — Stack/Queue + Matrix',
        summary: 'Add two matrices a and b of the same dimensions element-wise.',
        approach: [
          'Allocate result[rows][cols].',
          'Loop over every (i, j) and set result[i][j] = a[i][j] + b[i][j].'
        ],
        timeComplexity: 'O(rows × cols)',
        spaceComplexity: 'O(rows × cols)',
        javaCode: `public int[][] addMatrices(int[][] a, int[][] b) {
    int rows = a.length, cols = a[0].length;
    int[][] result = new int[rows][cols];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            result[i][j] = a[i][j] + b[i][j];
        }
    }
    return result;
}`
      }
    ]
  },
  {
    category: 'Day 4 — Matrix + Tree Foundations',
    color: '#F59E0B',
    problems: [
      {
        id: 'w3-matrix-multiplication',
        name: '16. Matrix Multiplication',
        difficulty: 'Easy',
        pattern: 'Standard Triple Loop · O(n^3)',
        why: 'Tests dimension alignment (rowsA × colsA by colsA × colsB -> rowsA × colsB).',
        category: 'Day 4 — Matrix + Tree Foundations',
        summary: 'Multiply two matrices a (rowsA × colsA) and b (colsA × colsB).',
        approach: [
          'Allocate result[rowsA][colsB].',
          'For each (i, j), accumulate sum += a[i][k] * b[k][j] for k from 0 to colsA - 1.'
        ],
        timeComplexity: 'O(rowsA × colsB × colsA) — O(n^3) for square matrices',
        spaceComplexity: 'O(rowsA × colsB)',
        javaCode: `public int[][] multiplyMatrices(int[][] a, int[][] b) {
    int rowsA = a.length, colsA = a[0].length, colsB = b[0].length;
    int[][] result = new int[rowsA][colsB];

    for (int i = 0; i < rowsA; i++) {
        for (int j = 0; j < colsB; j++) {
            int sum = 0;
            for (int k = 0; k < colsA; k++) {
                sum += a[i][k] * b[k][j];
            }
            result[i][j] = sum;
        }
    }
    return result;
}`
      },
      {
        id: 'w3-transpose-matrix',
        name: '17. Transpose Matrix',
        difficulty: 'Easy',
        pattern: 'New Matrix · Swap Row/Col Indices · O(rows × cols)',
        why: 'Handles rectangular matrices where dimensions swap from rows × cols to cols × rows.',
        category: 'Day 4 — Matrix + Tree Foundations',
        summary: 'Return the transpose of a 2D matrix by flipping rows and columns.',
        approach: [
          'Allocate result[cols][rows].',
          'For each (i, j), assign result[j][i] = matrix[i][j].'
        ],
        timeComplexity: 'O(rows × cols)',
        spaceComplexity: 'O(rows × cols)',
        javaCode: `public int[][] transpose(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    int[][] result = new int[cols][rows];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            result[j][i] = matrix[i][j];
        }
    }
    return result;
}`
      },
      {
        id: 'w3-rotate-matrix-90',
        name: '18. Rotate Matrix by 90 Degrees',
        difficulty: 'Medium',
        pattern: 'Transpose + Reverse Rows · In-Place · O(n^2)',
        why: 'Avoids extra matrix allocation by composing two simple in-place transforms.',
        category: 'Day 4 — Matrix + Tree Foundations',
        summary: 'Rotate an n × n matrix 90 degrees clockwise in-place.',
        approach: [
          'Transpose the matrix in-place (swap matrix[i][j] and matrix[j][i] for j >= i).',
          'Reverse each row using two pointers left and right.'
        ],
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        javaCode: `public void rotate(int[][] matrix) {
    int n = matrix.length;

    // Transpose
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            int tmp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = tmp;
        }
    }

    // Reverse each row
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
        id: 'w3-implement-tree-node',
        name: '19. Implement Binary Tree Node',
        difficulty: 'Easy',
        pattern: 'TreeNode Definition',
        why: 'Core building block for all binary tree and BST algorithms.',
        category: 'Day 4 — Matrix + Tree Foundations',
        summary: 'Define a Binary Tree node class with value, left child, and right child references.',
        approach: [
          'Store int val and TreeNode left, right references.',
          'Initialize val in constructor.'
        ],
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1) per node',
        javaCode: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}`
      },
      {
        id: 'w3-preorder-traversal',
        name: '20. Preorder Traversal',
        difficulty: 'Easy',
        pattern: 'Recursive · Root -> Left -> Right · O(n)',
        why: 'Used for tree serialization, copying trees, and prefix expression evaluation.',
        category: 'Day 4 — Matrix + Tree Foundations',
        summary: 'Traverse a binary tree in Preorder (Root, Left, Right) and collect node values.',
        approach: [
          'Base case: if root == null, return.',
          'Visit root (result.add(root.val)), then recurse on root.left and root.right.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) — recursion stack height',
        javaCode: `public void preorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    result.add(root.val);
    preorder(root.left, result);
    preorder(root.right, result);
}`
      }
    ]
  },
  {
    category: 'Day 5 — Matrix + Tree Traversal',
    color: '#EC4899',
    problems: [
      {
        id: 'w3-spiral-matrix',
        name: '21. Spiral Matrix Traversal',
        difficulty: 'Medium',
        pattern: 'Four Boundaries Shrinking Inward · O(rows × cols)',
        why: 'Tests careful boundary checks (if (top <= bottom) and if (left <= right)) to avoid duplicate reads.',
        category: 'Day 5 — Matrix + Tree Traversal',
        summary: 'Return all elements of an m × n matrix in spiral order.',
        approach: [
          'Maintain four boundaries: top, bottom, left, right.',
          'Traverse top row left->right, right col top->bottom, bottom row right->left (if top <= bottom), left col bottom->top (if left <= right).',
          'Shrink boundaries after each leg.'
        ],
        timeComplexity: 'O(rows × cols)',
        spaceComplexity: 'O(1) extra beyond output list',
        javaCode: `public List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    if (matrix.length == 0) return result;

    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) result.add(matrix[top][j]);
        top++;

        for (int i = top; i <= bottom; i++) result.add(matrix[i][right]);
        right--;

        if (top <= bottom) {
            for (int j = right; j >= left; j--) result.add(matrix[bottom][j]);
            bottom--;
        }

        if (left <= right) {
            for (int i = bottom; i >= top; i--) result.add(matrix[i][left]);
            left++;
        }
    }
    return result;
}`
      },
      {
        id: 'w3-search-sorted-matrix',
        name: '22. Search in a Row-wise and Column-wise Sorted Matrix',
        difficulty: 'Medium',
        pattern: 'Staircase Search from Top-Right · O(rows + cols)',
        why: 'Eliminates an entire row or column on each comparison from the top-right corner.',
        category: 'Day 5 — Matrix + Tree Traversal',
        summary: 'Search for target in a matrix where each row and each column is sorted in ascending order.',
        approach: [
          'Start at top-right corner: row = 0, col = cols - 1.',
          'If matrix[row][col] == target, return true.',
          'If > target, move left (col--); if < target, move down (row++).'
        ],
        timeComplexity: 'O(rows + cols)',
        spaceComplexity: 'O(1)',
        javaCode: `public boolean searchMatrix(int[][] matrix, int target) {
    int rows = matrix.length, cols = matrix[0].length;
    int row = 0, col = cols - 1; // start at top-right corner

    while (row < rows && col >= 0) {
        if (matrix[row][col] == target) {
            return true;
        } else if (matrix[row][col] > target) {
            col--; // eliminate this column
        } else {
            row++; // eliminate this row
        }
    }
    return false;
}`
      },
      {
        id: 'w3-inorder-traversal',
        name: '23. Inorder Traversal',
        difficulty: 'Easy',
        pattern: 'Recursive · Left -> Root -> Right · O(n)',
        why: 'Produces elements in sorted ascending order on a Binary Search Tree.',
        category: 'Day 5 — Matrix + Tree Traversal',
        summary: 'Traverse a binary tree in Inorder (Left, Root, Right) and collect node values.',
        approach: [
          'Base case: if root == null, return.',
          'Recurse on root.left, add root.val, then recurse on root.right.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) — recursion stack height',
        javaCode: `public void inorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    inorder(root.left, result);
    result.add(root.val);
    inorder(root.right, result);
}`
      },
      {
        id: 'w3-postorder-traversal',
        name: '24. Postorder Traversal',
        difficulty: 'Easy',
        pattern: 'Recursive · Left -> Right -> Root · O(n)',
        why: 'Used for bottom-up tree computations (heights, diameters, deleting nodes).',
        category: 'Day 5 — Matrix + Tree Traversal',
        summary: 'Traverse a binary tree in Postorder (Left, Right, Root) and collect node values.',
        approach: [
          'Base case: if root == null, return.',
          'Recurse on root.left, recurse on root.right, then add root.val.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) — recursion stack height',
        javaCode: `public void postorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    postorder(root.left, result);
    postorder(root.right, result);
    result.add(root.val);
}`
      },
      {
        id: 'w3-height-binary-tree',
        name: '25. Height of Binary Tree',
        difficulty: 'Easy',
        pattern: 'Recursive · Post-Order Depth · O(n)',
        why: 'Core bottom-up recursion pattern reused in balanced-tree and diameter problems.',
        category: 'Day 5 — Matrix + Tree Traversal',
        summary: 'Find the maximum depth (height in nodes) of a binary tree.',
        approach: [
          'Base case: if root == null, return 0.',
          'Compute leftHeight = height(root.left) and rightHeight = height(root.right).',
          'Return 1 + Math.max(leftHeight, rightHeight).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) — recursion stack height',
        javaCode: `public int height(TreeNode root) {
    if (root == null) return 0;
    int leftHeight = height(root.left);
    int rightHeight = height(root.right);
    return 1 + Math.max(leftHeight, rightHeight);
}`
      }
    ]
  },
  {
    category: 'Day 6 — Trees + BST Foundations',
    color: '#06B6D4',
    problems: [
      {
        id: 'w3-count-nodes',
        name: '26. Count Nodes',
        difficulty: 'Easy',
        pattern: 'Recursive · O(n)',
        why: 'Clean divide-and-conquer tree aggregation.',
        category: 'Day 6 — Trees + BST Foundations',
        summary: 'Count the total number of nodes in a binary tree.',
        approach: [
          'Base case: if root == null, return 0.',
          'Return 1 + countNodes(root.left) + countNodes(root.right).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) — recursion stack height',
        javaCode: `public int countNodes(TreeNode root) {
    if (root == null) return 0;
    return 1 + countNodes(root.left) + countNodes(root.right);
}`
      },
      {
        id: 'w3-level-order-traversal',
        name: '27. Level Order Traversal',
        difficulty: 'Medium',
        pattern: 'BFS with Queue · O(n)',
        why: 'Canonical breadth-first search on trees using levelSize snapshotting.',
        category: 'Day 6 — Trees + BST Foundations',
        summary: 'Return the level-by-level traversal of a binary tree as a list of lists.',
        approach: [
          'If root == null, return empty list; otherwise enqueue root.',
          'While queue is not empty, snapshot levelSize = queue.size().',
          'Poll levelSize nodes into a level list and enqueue their non-null left and right children.'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(w) — max width of the tree',
        javaCode: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;

    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        result.add(level);
    }
    return result;
}`
      },
      {
        id: 'w3-diameter-binary-tree',
        name: '28. Diameter of Binary Tree',
        difficulty: 'Easy',
        pattern: 'Recursive Height + Track Max Path · O(n)',
        why: 'Reuses the height() logic to compute diameter in O(n) instead of O(n^2) repeated height calls.',
        category: 'Day 6 — Trees + BST Foundations',
        summary: 'The diameter is the length (in edges) of the longest path between any two nodes — may or may not pass through the root.',
        approach: [
          'Maintain maxDiameter = 0.',
          'In heightAndDiameter(node), compute leftHeight and rightHeight.',
          'Update maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight).',
          'Return 1 + Math.max(leftHeight, rightHeight).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) — recursion stack height',
        javaCode: `private int maxDiameter = 0;

public int diameterOfBinaryTree(TreeNode root) {
    maxDiameter = 0;
    heightAndDiameter(root);
    return maxDiameter;
}

private int heightAndDiameter(TreeNode node) {
    if (node == null) return 0;
    int leftHeight = heightAndDiameter(node.left);
    int rightHeight = heightAndDiameter(node.right);
    maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);
    return 1 + Math.max(leftHeight, rightHeight);
}`
      },
      {
        id: 'w3-bst-insert',
        name: '29. BST Insert',
        difficulty: 'Medium',
        pattern: 'Recursive · O(h), h = tree height',
        why: 'Core mutating recursion pattern on Binary Search Trees.',
        category: 'Day 6 — Trees + BST Foundations',
        summary: 'Insert a value into a Binary Search Tree and return the updated root.',
        approach: [
          'If root == null, return new TreeNode(val).',
          'If val < root.val, assign root.left = insert(root.left, val).',
          'Else if val > root.val, assign root.right = insert(root.right, val).'
        ],
        timeComplexity: 'O(h) — O(log n) balanced, O(n) skewed',
        spaceComplexity: 'O(h)',
        javaCode: `public TreeNode insert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    if (val < root.val) {
        root.left = insert(root.left, val);
    } else if (val > root.val) {
        root.right = insert(root.right, val);
    }
    return root; // duplicates ignored
}`
      },
      {
        id: 'w3-bst-search',
        name: '30. BST Search',
        difficulty: 'Easy',
        pattern: 'Recursive · O(h)',
        why: 'Uses BST ordering invariant to discard one subtree at every step.',
        category: 'Day 6 — Trees + BST Foundations',
        summary: 'Search for a target value in a Binary Search Tree.',
        approach: [
          'If root == null, return false; if root.val == val, return true.',
          'Recurse left if val < root.val, otherwise recurse right.'
        ],
        timeComplexity: 'O(h) — O(log n) balanced, O(n) skewed',
        spaceComplexity: 'O(h)',
        javaCode: `public boolean search(TreeNode root, int val) {
    if (root == null) return false;
    if (root.val == val) return true;
    return val < root.val ? search(root.left, val) : search(root.right, val);
}`
      }
    ]
  },
  {
    category: 'Day 7 — BST Core Operations',
    color: '#10B981',
    problems: [
      {
        id: 'w3-bst-delete',
        name: '31. BST Delete',
        difficulty: 'Medium',
        pattern: 'Three Cases: Leaf, One Child, Two Children · O(h)',
        why: 'Tests complete BST structural invariants including inorder-successor replacement.',
        category: 'Day 7 — BST Core Operations',
        summary: 'Delete a node with value key from a Binary Search Tree and return the updated root.',
        approach: [
          'Locate key recursively using BST ordering.',
          'If node has 0 or 1 child, return the non-null child (or null).',
          'If node has 2 children, find inorder successor (min of right subtree), copy its value, and delete the successor from root.right.'
        ],
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(h)',
        javaCode: `public TreeNode deleteNode(TreeNode root, int key) {
    if (root == null) return null;

    if (key < root.val) {
        root.left = deleteNode(root.left, key);
    } else if (key > root.val) {
        root.right = deleteNode(root.right, key);
    } else {
        // Node found
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;

        // Two children: replace with inorder successor (min of right subtree)
        TreeNode successor = findMin(root.right);
        root.val = successor.val;
        root.right = deleteNode(root.right, successor.val);
    }
    return root;
}

private TreeNode findMin(TreeNode node) {
    while (node.left != null) node = node.left;
    return node;
}`
      },
      {
        id: 'w3-bst-min-max',
        name: '32. Minimum and Maximum in BST',
        difficulty: 'Easy',
        pattern: 'Follow Left/Right Spine · O(h)',
        why: 'Demonstrates that BST extremes always lie along the leftmost and rightmost paths.',
        category: 'Day 7 — BST Core Operations',
        summary: 'Find the minimum and maximum values in a non-empty Binary Search Tree.',
        approach: [
          'Minimum: follow root.left until root.left == null.',
          'Maximum: follow root.right until root.right == null.'
        ],
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(1)',
        javaCode: `public int findMin(TreeNode root) {
    while (root.left != null) root = root.left;
    return root.val;
}

public int findMax(TreeNode root) {
    while (root.right != null) root = root.right;
    return root.val;
}`
      },
      {
        id: 'w3-validate-bst',
        name: '33. Check if a Binary Tree is BST',
        difficulty: 'Medium',
        pattern: 'Recursive Min/Max Bounds · O(n)',
        why: 'Checking only immediate children fails; every node must satisfy ancestor range bounds.',
        category: 'Day 7 — BST Core Operations',
        summary: 'Validate whether a binary tree satisfies the strict Binary Search Tree property.',
        approach: [
          'Pass nullable (min, max) bounds down the recursion.',
          'If min != null && node.val <= min, or max != null && node.val >= max, return false.',
          'Recurse left with (min, node.val) and right with (node.val, max).'
        ],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        javaCode: `public boolean isValidBST(TreeNode root) {
    return validate(root, null, null);
}

private boolean validate(TreeNode node, Integer min, Integer max) {
    if (node == null) return true;
    if ((min != null && node.val <= min) || (max != null && node.val >= max)) {
        return false;
    }
    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
}`
      },
      {
        id: 'w3-lca-bst',
        name: '34. Lowest Common Ancestor in BST',
        difficulty: 'Medium',
        pattern: 'Use BST Ordering · O(h)',
        why: 'Splits directly in O(1) space using BST value comparisons without full-tree recursion.',
        category: 'Day 7 — BST Core Operations',
        summary: 'Find the lowest common ancestor (LCA) of two given nodes p and q in a BST.',
        approach: [
          'Start curr = root.',
          'If both p.val and q.val are < curr.val, move curr = curr.left.',
          'If both are > curr.val, move curr = curr.right.',
          'Otherwise curr is the split point — return curr.'
        ],
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(1)',
        javaCode: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    TreeNode curr = root;
    while (curr != null) {
        if (p.val < curr.val && q.val < curr.val) {
            curr = curr.left;
        } else if (p.val > curr.val && q.val > curr.val) {
            curr = curr.right;
        } else {
            return curr; // split point -> this is the LCA
        }
    }
    return null;
}`
      }
    ]
  }
];
