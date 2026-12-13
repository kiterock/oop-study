CHAPTERS.push({
  id: "c073",
  short: "07-3 Algorithm",
  title: "OOP07-3 — STL Algorithms (sort, find, find_if, transform)",
  readMin: 5,
  summary: `
<h3>★★ 기본</h3>
<ul>
<li>STL에는 sequence container에 작동하는 algorithm도 있음 → <code>#include &lt;algorithm&gt;</code></li>
<li>sort, find, find_if, binary_search, count, min/max, swap, partition, rotate, set_union/difference/intersection, <b>transform</b></li>
<li>algorithm은 <b>iterator로 원소에 접근</b> → iterator 인터페이스를 제공하는 어떤 컨테이너에도 동작</li>
<li>범위는 iterator 쌍 <b>[first, last)</b>: last는 <b>포함 안 됨</b></li>
</ul>

<h3><span class="s3">★★★</span> sort()</h3>
<ul>
<li><code>sort(p, q)</code>: p부터 q <b>직전까지</b> 정렬 [p, q). 전체: <code>sort(A.begin(), A.end());</code></li>
<li>2016 T/F: "sort(p,q) sorts including p and q" → <b>FALSE</b> (q 미포함)</li>
<li>works with <b>any random access sequence container</b>: vector, deque <b>O / list X</b></li>
<li>Guaranteed <b>O(n log n)</b></li>
<li>user-defined type: comparator 함수 또는 functor 넘김. 2017: <code>static bool comp_student(const Student&amp; a, const Student&amp; b) { return a.stu_id &lt; b.stu_id; }</code></li>
</ul>

<h3><span class="s3">★★★</span> find() / find_if()</h3>
<ul>
<li><b>find</b>: searches <b>linearly</b>, stops when an item <b>matches the 3rd argument</b>. 못 찾으면 <b>end()</b> 리턴</li>
<li>big limitation: requires an <b>exact match by value</b></li>
<li>user-defined type은 <b>operator== 필요</b> (built-in은 불필요)</li>
<li><b>find_if(first, last, f)</b>: [first,last)에서 <b>f를 적용해 true인 첫 원소</b>의 iterator. IsOdd 예: 10 25 40 55 → <b>25</b></li>
<li>두 번째 occurrence 찾기: <code>p = find(++p, x.end(), v);</code></li>
</ul>

<h3><span class="s3">★★★</span> transform (2023 빈칸 + 2024·2025 코드)</h3>
<ul>
<li>applies an operation <b>sequentially to the elements of one or two ranges</b> and stores the result in <b>another range</b></li>
<li><code>transform(arr, arr+n, arr, op);</code> → 각 원소에 op 적용해서 arr에 덮어씀. op = 함수/함수포인터/<b>functor</b>/lambda</li>
</ul>`,
  cards: [
    { id: "c073-1", type: "term", star: 2, q: `Which header must be included to use STL algorithms? How do algorithms access container elements?`, kw: ["#include &lt;algorithm&gt;", "through iterators"], a: `<code>#include &lt;algorithm&gt;</code>. Algorithms access elements <b>through iterators</b>, so they work on any container that provides iterators.` },
    { id: "c073-2", type: "desc", star: 3, exam: true, src: "2016", q: `T/F: "In STL, sort(p, q) sorts all elements between p and q including p and q." What is its running time?`, kw: ["FALSE", "[p, q): q excluded", "O(n log n)"], a: `<b>FALSE</b> → sorts <b>[p, q)</b>: p included, <b>q excluded</b> (past-the-end).<br>Guaranteed <b>O(n log n)</b>.` },
    { id: "c073-3", type: "desc", star: 3, q: `Which containers can sort() be used with? Why not list?`, kw: ["random access sequence containers", "vector, deque O", "list X"], a: `Any <b>random access</b> sequence container: <b>vector, deque</b>. <b>Not list</b> (list is a doubly linked list without random access iterators).` },
    { id: "c073-4", type: "desc", star: 3, q: `How does find() work? What does it return if not found? What is its big limitation?`, kw: ["linear search", "returns end()", "exact match by value"], a: `Searches <b>linearly</b> through a sequence and stops when an item <b>matches the 3rd argument</b>. Not found → returns <b>end()</b> (last).<br>Limitation: requires an <b>exact match by value</b>.` },
    { id: "c073-5", type: "desc", star: 2, q: `What must a user-defined type provide to be searched with find()?`, kw: ["operator=="], a: `<b>operator==</b> (not needed for built-in types).<br>예: <code>bool operator==(const int a) { return key == a; }</code> → <code>find(vec.begin(), vec.end(), 3)</code>` },
    { id: "c073-6", type: "code", star: 2, q: `Output?<pre>bool IsOdd(int i) { return (i%2)==1; }
// myvector: 10 25 40 55
it = find_if(myvector.begin(), myvector.end(), IsOdd);
cout &lt;&lt; *it;</pre>`, kw: ["25"], a: `<b>25</b> — find_if returns the first element in [first, last) for which f returns true.` },
    { id: "c073-7", type: "term", star: 3, exam: true, src: "2023", q: `______, defined in the C++ STL algorithms library, applies an operation sequentially to the elements of one or two ranges and stores the result in another range.`, kw: ["transform"], a: `<b>transform</b><br><code>transform(arr, arr+n, arr, op);</code>` },
    { id: "c073-8", type: "code", star: 2, exam: true, src: "2017", q: `Write a comparator to sort Students by stu_id ascending:<pre>sort(v.begin(), v.end(), comp_student);</pre>`, kw: ["bool comp_student(const Student& a, const Student& b)", "return a.stu_id &lt; b.stu_id;"], a: `<pre>static bool comp_student(const Student&amp; a, const Student&amp; b) {
  return a.stu_id &lt; b.stu_id;
}</pre>내림차순이면 &gt;` },
    { id: "c073-9", type: "code", star: 1, q: `Output?<pre>vector&lt;string&gt; c = {"Mozart","Bach","Chopin","Beethoven"};
sort(c.begin(), c.end());</pre>`, kw: ["Bach Beethoven Chopin Mozart"], a: `<b>Bach Beethoven Chopin Mozart</b> (string은 사전순)` }
  ]
});
