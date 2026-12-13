CHAPTERS.push({
  id: "c071",
  short: "07-1 STL·컨테이너",
  title: "OOP07-1 — Intro to STL, Containers (vector / list / stack)",
  readMin: 8,
  summary: `
<h3><span class="s3">★★★</span> STL 정의 / 3 categories</h3>
<ul>
<li>STL = a set of C++ <b>template classes</b> to provide common programming <b>data structures and functions</b> (C++ standard library 포함)</li>
<li>3 basic components (2016 빈칸): <b>Containers, Iterators, Algorithms</b></li>
<li><b>Container class</b>: <b>a holder object that stores a collection of other objects with any (user-defined or built-in) data types</b> ← 2017·2022·2023·2024 빈칸</li>
<li><b>Iterator</b>: similar to pointer (container의 원소를 가리킴), 컨테이너 종류마다 구현, 원소는 iterator로 접근</li>
<li><b>Algorithm</b>: STL 객체에 sort, search 등 연산 수행</li>
<li>2022·2024 빈칸: a container manages storage space for its elements and provides member functions to access them, <b>either directly or through iterators</b></li>
</ul>

<h3><span class="s3">★★★</span> Container 분류</h3>
<table>
<tr><th>분류</th><th>종류</th><th>특징</th></tr>
<tr><td><b>Sequence</b></td><td>vector, list, deque</td><td>sequential collection</td></tr>
<tr><td><b>Associative</b></td><td>set, map (hash_set ...)</td><td>set: 중복 X, ordered, <b>balanced BST</b>, fast search / map: <b>key-value</b> pair in balanced BST / hash: fast but no order</td></tr>
<tr><td><b>Container Adapters</b></td><td>stack, queue, <b>priority queue</b></td><td>implemented <b>on top of another container</b></td></tr>
</table>
<p>2019 T/F: "map is a sequential container" → <b>FALSE</b> (associative)</p>
<p><b>Priority queue</b> (2022·2025 서술, 슬라이드엔 이름만): a queue in which <b>each element has a priority, and the element with the highest priority is removed first</b></p>

<h3>★★ Sequence 연산</h3>
<ul>
<li>모두: front(), back(), push_back(), pop_back(), size(), empty(), resize(), ==/!=/&lt; 비교, insert(p,x), erase(p), clear()</li>
<li>vector, deque만: <b>[ ]</b> (index not checked)</li>
<li>list, deque만: <b>push_front(), pop_front()</b></li>
</ul>

<h3><span class="s3">★★★</span> vector</h3>
<ul>
<li>Dynamic array. Elements stored in <b>contiguous storage locations</b> (2024 빈칸 j). <b>Size can change dynamically</b>, storage handled automatically (2024 빈칸 k)</li>
<li>잘하는 것: index로 접근 <b>O(1) random access</b>, 순회 (linear), <b>끝에서</b> 추가/삭제 / 중간 삽입·삭제는 느림</li>
<li><code>#include &lt;vector&gt;</code>, <code>vector&lt;int&gt; v;</code>, <code>vector&lt;int&gt;* p = new vector&lt;int&gt;;</code></li>
<li><b>size()</b> = 원소 개수, <b>capacity()</b> = 현재 할당된 storage 크기, <b>max_size()</b> = theoretical limit (2024 빈칸 n, o). 예: size 100, capacity 141</li>
</ul>

<h3><span class="s3">★★★</span> Array vs Vector (2017·2019·2023)</h3>
<table>
<tr><th></th><th>장점</th><th>단점</th></tr>
<tr><td>Array</td><td>less memory, faster (no management overhead)</td><td><b>fixed size</b></td></tr>
<tr><td>Vector</td><td><b>dynamic size</b>, automatic storage</td><td><b>more memory</b> (extra capacity)</td></tr>
</table>
<p>공통점: contiguous storage → fast random access by index</p>

<h3>★★ list / stack / 예제 출력</h3>
<ul>
<li><b>list</b> = <b>doubly-linked list</b>: 앞/뒤만 빠르게 접근, <b>어느 위치든 추가/삭제</b> 빠름</li>
<li><b>stack</b> = <b>LIFO</b>: push, pop, top, empty, size. push 0~4 → pop 순서 <b>4 3 2 1 0</b></li>
<li>erase 예제: 1~10에서 erase(begin()+5) → 6 삭제, erase(begin(), begin()+3) → 1,2,3 삭제 → <b>4 5 7 8 9 10</b></li>
</ul>`,
  cards: [
    { id: "c071-1", type: "term", star: 2, q: `What is STL?`, kw: ["set of C++ template classes", "common data structures and functions"], a: `A set of C++ <b>template classes</b> to provide common programming <b>data structures (containers)</b> and <b>functions (algorithms)</b>; included in the C++ standard library.` },
    { id: "c071-2", type: "term", star: 3, exam: true, src: "2016", q: `Three basic components (categories) of STL?`, kw: ["Containers", "Iterators", "Algorithms"], a: `<b>Containers, Iterators, Algorithms</b>` },
    { id: "c071-3", type: "term", star: 3, exam: true, src: "2024·2023·2022·2017", q: `______ is a holder object that stores a collection of other objects with any data types.`, kw: ["Container (class)"], a: `<b>Container (container class)</b> — any (user-defined or built-in) data types` },
    { id: "c071-4", type: "term", star: 3, exam: true, src: "2024·2022", q: `In STL, a container manages storage space for its elements and provides member functions to access them, either directly or through ______.`, kw: ["iterators"], a: `<b>iterators</b>` },
    { id: "c071-5", type: "desc", star: 3, q: `Three kinds of STL containers, with examples?`, kw: ["Sequence: vector, list, deque", "Associative: set, map", "Adapters: stack, queue, priority queue"], a: `<b>Sequence</b>: vector, list, deque<br><b>Associative</b>: set, map (balanced BST), hash_set<br><b>Container adapters</b>: stack, queue, priority queue (implemented on top of another container)` },
    { id: "c071-6", type: "desc", star: 2, exam: true, src: "2019", q: `T/F: "In STL, a map is a sequential container." Describe set and map.`, kw: ["FALSE: associative", "set: no duplicates, ordered, BST", "map: key-value pair"], a: `<b>FALSE</b> → map is an <b>associative</b> container.<br><b>set</b>: duplicates not allowed, ordered data in a balanced BST, fast search.<br><b>map</b>: <b>key-value pairs</b> in a balanced BST (<code>person["hong"] = obj;</code>).` },
    { id: "c071-7", type: "term", star: 3, exam: true, src: "2025·2022", q: `What is a priority queue? (under 15 words)`, kw: ["each element has a priority", "highest priority removed first"], a: `A queue in which <b>each element has a priority, and the element with the highest priority is removed first</b>.<br>STL에선 container adapter` },
    { id: "c071-8", type: "term", star: 2, q: `What is a container adapter?`, kw: ["implemented on top of another container", "stack, queue, priority queue"], a: `A container <b>implemented on top of another container</b>: stack, queue, priority queue.` },
    { id: "c071-9", type: "term", star: 3, exam: true, src: "2024", q: `Just like arrays, STL vectors use (j) storage locations for their elements. But unlike arrays, their (k) can change dynamically, with storage handled automatically.`, kw: ["contiguous", "size"], a: `(j) <b>contiguous</b> (k) <b>size</b>` },
    { id: "c071-10", type: "desc", star: 2, q: `What is a vector good at, and what is it bad at?`, kw: ["O(1) random access by index", "add/remove at end", "insert/erase in middle is slow"], a: `Good: <b>accessing elements by index, O(1) (random access)</b>, iterating (linear time), <b>adding/removing at the end</b>.<br>Bad: <b>inserting/erasing in the middle</b> (elements must shift).` },
    { id: "c071-11", type: "term", star: 3, exam: true, src: "2024·2019", q: `vector member functions: (1) number of elements? (2) size of storage currently allocated? (3) theoretical limit on size?`, kw: ["size()", "capacity()", "max_size()"], a: `(1) <b>size()</b> (2) <b>capacity()</b> (3) <b>max_size()</b><br>2019 T/F: "size() returns allocated memory in bytes" → <b>FALSE</b>` },
    { id: "c071-12", type: "cmp", star: 3, exam: true, src: "2023·2019·2017", q: `Array vs vector: relative advantage and disadvantage of each (with why)?`, kw: ["array: less memory/faster, fixed size", "vector: dynamic size, more memory"], a: `<b>Array</b> +: less memory, faster (no management overhead) / −: <b>fixed size</b>, cannot grow.<br><b>Vector</b> +: <b>dynamic size</b>, storage handled automatically / −: <b>more memory</b>, extra capacity reserved.<br>Both: contiguous → fast random access.` },
    { id: "c071-13", type: "desc", star: 2, q: `Which sequence containers support [ ] ? Which support push_front / pop_front?`, kw: ["[ ]: vector, deque", "push_front: list, deque"], a: `<b>[ ]</b> (index not checked): <b>vector, deque</b><br><b>push_front / pop_front</b>: <b>list, deque</b> (not vector)<br>front, back, push_back, pop_back, size, empty, insert, erase, clear: all` },
    { id: "c071-14", type: "term", star: 2, q: `What kind of data structure is STL list? What is it good at?`, kw: ["doubly-linked list", "add/remove at any position"], a: `<b>Doubly-linked list</b>. Fast access to front and back only; fast <b>add/remove at any position</b>. No random access ([ ] 없음).` },
    { id: "c071-15", type: "code", star: 2, q: `Output?<pre>stack&lt;int&gt; s;
for (int i=0; i&lt;5; ++i) s.push(i);
while (!s.empty()) { cout &lt;&lt; " " &lt;&lt; s.top(); s.pop(); }</pre>`, kw: ["4 3 2 1 0", "LIFO"], a: `<b>4 3 2 1 0</b> (stack = LIFO)` },
    { id: "c071-16", type: "code", star: 2, q: `Output?<pre>vector&lt;int&gt; v;  // 1..10 push_back
v.erase(v.begin()+5);
v.erase(v.begin(), v.begin()+3);
// print all</pre>`, kw: ["4 5 7 8 9 10"], a: `<b>4 5 7 8 9 10</b><br>begin()+5 = 6번째(값 6) 삭제 → [begin, begin+3) = 1,2,3 삭제 (끝 미포함)` },
    { id: "c071-17", type: "code", star: 1, q: `Output?<pre>list&lt;int&gt; mylist(2, 100);
mylist.push_front(200);
mylist.push_front(300);</pre>`, kw: ["300 200 100 100"], a: `<b>300 200 100 100</b>` }
  ]
});
