CHAPTERS.push({
  id: "c081",
  short: "08-1 auto·lambda",
  title: "OOP08-1 — Modern C++: auto, decltype, range-based for, Lambda (2025 신규 출제)",
  readMin: 6,
  summary: `
<p class="muted">올해 공지된 범위(modern C++). 기출은 2025 lambda 빈칸 하나뿐 → 슬라이드 정의 문장 위주로 외우기</p>

<h3><span class="s3">★★★</span> auto</h3>
<ul>
<li>type of variable is <b>automatically deduced at compile time</b></li>
<li><b>must be initialized</b>: <code>auto d;</code> → <b>compile error</b></li>
<li><b>Still statically typed</b>: once deduced, the type is <b>fixed</b></li>
<li>Best used when types are <b>obvious or verbose</b> (iterators, range loops). explicit type이 더 명확할 때도 있음</li>
<li><code>for (auto it = vec.begin(); it != vec.end(); it++)</code> ← <code>vector&lt;int&gt;::iterator</code> 대체</li>
<li><b>decltype</b>: extracts type from a variable. <code>int a = 5; decltype(a) b = a + 7;</code> → b는 int</li>
</ul>

<h3><span class="s3">★★★</span> range-based for loop</h3>
<table>
<tr><th>형태</th><th>copy?</th><th>vec 수정?</th></tr>
<tr><td><code>for (int x : vec)</code> / <code>for (auto x : vec)</code></td><td><b>copy occurs</b></td><td>X (복사본만 바뀜)</td></tr>
<tr><td><code>for (auto&amp; x : vec)</code></td><td>no copy</td><td><b>O (modification possible)</b></td></tr>
<tr><td><code>for (const auto&amp; x : vec)</code></td><td>no copy</td><td>X (no modification)</td></tr>
</table>
<p>→ 4강 f(T) / f(T&amp;) / f(const T&amp;) 와 똑같은 논리</p>

<h3><span class="s3">★★★</span> Lambda function (lambda expression) — 2025 (i)~(l)</h3>
<ul>
<li><b>An anonymous function object</b>, defined <b>at the location where it is invoked or passed as an argument to a function</b></li>
<li>Not reused, <b>no function name</b> 필요. 몇 줄 코드를 algorithm에 넘길 때</li>
<li>Useful for <b>short, temporary, or one-time-use</b> functions, especially with <b>STL algorithms (sort, transform)</b>, threads, callbacks/event handlers</li>
<li>Advantages: <b>readability / locality</b> (logic is right where it is used, related logic close together), separate function 불필요 → <b>reducing complexity</b></li>
<li>Form: <code>[capture](parameters) -&gt; return_type { body }</code> — <b>-&gt; return_type은 생략 가능</b> (compiler deduces)</li>
</ul>
<table>
<tr><th>capture</th><th>의미</th></tr>
<tr><td><code>[a]</code></td><td>a를 by value (복사, 수정 불가)</td></tr>
<tr><td><code>[&amp;a]</code></td><td>a를 by reference (수정 시 원본 바뀜)</td></tr>
<tr><td><code>[=]</code></td><td>all by value</td></tr>
<tr><td><code>[&amp;]</code></td><td>all by reference</td></tr>
<tr><td><code>[x, &amp;y]</code> / <code>[=, &amp;d]</code></td><td>mixed</td></tr>
</table>

<h3>★★ 예제 출력</h3>
<ul>
<li>lambda1: <code>sort(v.begin(), v.end(), [](const int&amp; a, const int&amp; b) { return a &gt; b; });</code> → 내림차순 <b>7 5 4 3 3 2 1 1</b></li>
<li>lambda3: c=8, d=10, <code>[=, &amp;d](int a, int b){ d += a+b+c; return d; }</code>, add(3,4) → <b>25</b>, d=<b>25</b></li>
<li>lambda2: {10,25,4,30,15}, threshold 20, remove_if + <code>[=, &amp;removed_count]</code> → <b>Removed: 2</b>, 남은 값 <b>10 4 15</b></li>
</ul>`,
  cards: [
    { id: "c081-1", type: "term", star: 3, q: `What is auto in C++? When is the type determined?`, kw: ["type automatically deduced", "at compile time"], a: `The type of the variable is <b>automatically deduced at compile time</b> from its initializer.` },
    { id: "c081-2", type: "desc", star: 3, q: `Rules of auto: (1) Is <code>auto d;</code> OK? (2) Is the variable dynamically typed? (3) When is it best used?`, kw: ["must be initialized → compile error", "still statically typed, type fixed", "types obvious or verbose (iterators)"], a: `(1) <b>Compile error</b> — auto <b>must be initialized</b>.<br>(2) No — <b>still statically typed</b>; once deduced, the type is fixed.<br>(3) When types are <b>obvious or verbose</b>, e.g. iterators, range loops.` },
    { id: "c081-3", type: "term", star: 2, q: `What does decltype do? <code>int a = 5; decltype(a) b = a + 7;</code>`, kw: ["extracts type from a variable", "b is int"], a: `<b>Extracts the type from a variable</b> (expression). b is <b>int</b> (= 12).` },
    { id: "c081-4", type: "cmp", star: 3, q: `range-based for: difference among <code>for (auto x : vec)</code>, <code>for (auto&amp; x : vec)</code>, <code>for (const auto&amp; x : vec)</code>?`, kw: ["auto x: copy occurs", "auto&: no copy, can modify", "const auto&: no copy, no modification"], a: `<b>auto x</b>: <b>copy occurs</b> (changing x does not change vec).<br><b>auto&amp; x</b>: <b>no copy, modification of vec possible</b>.<br><b>const auto&amp; x</b>: <b>no copy, no modification</b>.` },
    { id: "c081-5", type: "code", star: 2, q: `vec = {1, 2, 3}. Output?<pre>for (auto x : vec) x *= 10;
for (auto&amp; y : vec) y += 1;
for (const auto&amp; z : vec) cout &lt;&lt; z &lt;&lt; " ";</pre>`, kw: ["2 3 4"], a: `<b>2 3 4</b> — the first loop modifies copies only; the second modifies vec through references.` },
    { id: "c081-6", type: "term", star: 3, exam: true, src: "2025", q: `In C++11 and later, (i) is a convenient way of defining an anonymous function object at the location where it is invoked or passed as (j) to a function. (i) is useful for (k), temporary and one-time-use functions, especially when used with (l), threads, or event handlers.`, kw: ["lambda function", "an argument", "short", "STL algorithms"], a: `(i) <b>lambda function (lambda expression)</b> (j) <b>an argument</b> (k) <b>short</b> (l) <b>STL algorithms</b>` },
    { id: "c081-7", type: "desc", star: 3, q: `Advantages of lambda functions?`, kw: ["readability / locality", "logic right where it is used", "no separate function → less complexity"], a: `<b>Readability / locality</b>: the logic is right where it is used; related logic is close together.<br>No need to make <b>separate (named) functions</b> → reduced complexity.` },
    { id: "c081-8", type: "desc", star: 3, q: `Typical form of a lambda function? Is the return type required?`, kw: ["[capture](parameters) -> return_type { body }", "return type can be omitted"], a: `<code>[capture](parameters) -&gt; return_type { body }</code><br><b>"-&gt; return_type" may be omitted</b>: the compiler deduces it automatically.<br>[capture] controls how surrounding-scope variables are accessed ([=] by value, [&amp;] by reference).` },
    { id: "c081-9", type: "term", star: 3, q: `Lambda captures: meaning of [a], [&amp;a], [=], [&amp;], [x, &amp;y]?`, kw: ["[a] by value", "[&amp;a] by reference", "[=] all by value", "[&] all by reference", "mixed"], a: `<b>[a]</b>: a by value / <b>[&amp;a]</b>: a by reference / <b>[=]</b>: all by value / <b>[&amp;]</b>: all by reference / <b>[x, &amp;y]</b>: mixed (x by value, y by reference)` },
    { id: "c081-10", type: "code", star: 3, q: `Output?<pre>int c = 8; int d = 10;
auto add = [=, &amp;d](int a, int b) {
  d += a + b + c;
  return d;
};
cout &lt;&lt; add(3, 4) &lt;&lt; endl;
cout &lt;&lt; "d=" &lt;&lt; d &lt;&lt; endl;</pre>`, kw: ["25", "d=25"], a: `<b>25</b><br><b>d=25</b><br>d는 참조 캡처 → 원본이 10+3+4+8 = 25로 바뀜. c는 값 캡처` },
    { id: "c081-11", type: "code", star: 2, q: `Output?<pre>vector&lt;int&gt; v = {4, 1, 3, 5, 2, 3, 1, 7};
sort(v.begin(), v.end(), [](const int&amp; a, const int&amp; b) { return a &gt; b; });</pre>`, kw: ["7 5 4 3 3 2 1 1"], a: `<b>7 5 4 3 3 2 1 1</b> (a &gt; b → descending)` },
    { id: "c081-12", type: "code", star: 2, q: `Output?<pre>vector&lt;int&gt; nums = {10, 25, 4, 30, 15};
int threshold = 20, removed_count = 0;
auto new_end = remove_if(nums.begin(), nums.end(),
  [=, &amp;removed_count](int x) {
    if (x &gt; threshold) { ++removed_count; return true; }
    return false; });
nums.erase(new_end, nums.end());
// print "Removed: " count, then nums</pre>`, kw: ["Removed: 2", "10 4 15"], a: `<b>Removed: 2</b><br><b>10 4 15</b><br>removed_count는 참조 캡처라 바깥 변수가 증가` },
    { id: "c081-13", type: "term", star: 2, q: `Lambda function is ______ function object. It is not reused and does not require a function ______.`, kw: ["an anonymous", "name"], a: `<b>an anonymous</b> function object / function <b>name</b>` }
  ]
});
