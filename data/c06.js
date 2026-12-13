CHAPTERS.push({
  id: "c06",
  short: "06 템플릿",
  title: "OOP06 — Template (개념 빈칸 + 짧은 템플릿 코드 매년)",
  readMin: 6,
  summary: `
<h3><span class="s3">★★★</span> Function Template / Instantiation (2024·2025)</h3>
<ul>
<li>비슷한 함수가 타입만 다를 때 하나로: <code>template&lt;typename T&gt; T max(const T&amp; a, const T&amp; b) { return (a &gt; b) ? a : b; }</code></li>
<li><code>typename</code> 대신 <code>class</code> 가능 (typename 권장, class는 old-fashioned)</li>
<li>template definition은 <b>함수가 아님</b> → function template 자체를 호출할 수 없음</li>
<li><b>Template instantiation</b>: <b>the compiler creates</b> a specific function (or class) from a template for given types. max(i,j)와 max(a,b) 호출 → 컴파일러가 int용, string용 두 함수 생성</li>
<li><b>No automatic type conversion</b> for template arguments: <code>max(4, 5.5)</code> → <b>Error</b>, <code>max&lt;double&gt;(4, 5.5)</code> → OK</li>
<li>인자 2개 타입 다르게: <code>template&lt;typename T1, typename T2&gt;</code> → print_max(4, 5.5) OK</li>
</ul>

<h3><span class="s3">★★★</span> Class Template</h3>
<ul>
<li>특히 <b>container class</b> 정의에 유용 (List&lt;T&gt;, Stack&lt;T&gt;)</li>
<li>function template: 컴파일러가 template argument <b>추론 가능</b> (max(4,5))</li>
<li>class template: <b>항상 명시</b>해야 함 → <code>List primes;</code> Error / <code>List&lt;int&gt; primes;</code> OK</li>
<li>Common error: 인자로 T를 추론할 수 없으면 에러 → <code>create();</code> Error → <code>create&lt;int&gt;()</code></li>
<li>멤버함수 밖 정의: <code>template&lt;typename T&gt; T thing&lt;T&gt;::set_data(T data) {...}</code></li>
</ul>

<h3><span class="s3">★★★</span> 시험 코드 (그대로 외우기)</h3>
<pre>// 2019·2023 Max
template&lt;typename T&gt;
T Max(T a, T b) { return (a &gt; b) ? a : b; }

// 2022 mySwap  (참조 &amp; 필수!)
template&lt;typename T&gt;
void mySwap(T&amp; x, T&amp; y) { T t = x; x = y; y = t; }

// 2025 sort_and_getmin (x에 작은 값, y에 큰 값, 작은 값 리턴)
template&lt;typename T&gt;
T sort_and_getmin(T&amp; x, T&amp; y) {
  if (x &gt; y) { T t = x; x = y; y = t; }
  return x;
}

// 2022·2024 Stack
Stack(int n) { size = n; top = 0; stackPtr = new T[size]; }
bool push(const T&amp; item) {
  if (isFull()) return false;
  stackPtr[top++] = item; return true;
}
bool pop(T&amp; item) {
  if (isEmpty()) return false;
  item = stackPtr[--top]; return true;
}</pre>
<p>Stack은 LIFO: push 5,8,7 → pop x,y,z = <b>7 8 5</b></p>`,
  cards: [
    { id: "c06-1", type: "term", star: 3, exam: true, src: "2025·2024", q: `In C++, the process of creating a specific function or class from a template is called (m). This process is performed by (n).`, kw: ["template instantiation", "the compiler"], a: `(m) <b>template instantiation</b> (n) <b>the compiler</b>` },
    { id: "c06-2", type: "desc", star: 3, exam: true, src: "2024", q: `What is "function template instantiation"? (under 12 English words)`, kw: ["the compiler creates a specific function", "for given types"], a: `<b>The compiler creates a specific function from a template for given types.</b><br>예: max(i, j)와 max(a, b) → int용, string용 max 두 개 생성` },
    { id: "c06-3", type: "desc", star: 2, q: `Can you call a function template directly? What about <code>typename</code> vs <code>class</code>?`, kw: ["template is not a function", "typename = class (typename preferred)"], a: `No — a template definition is <b>not a function</b>; the compiler instantiates functions from it.<br><code>template&lt;class T&gt;</code> is equivalent to <code>template&lt;typename T&gt;</code>; <b>typename is preferred</b> (class is old-fashioned).` },
    { id: "c06-4", type: "desc", star: 3, q: `With <code>template&lt;typename T&gt; T max(const T&amp; a, const T&amp; b)</code>, which calls are OK?<br>(1) max(3, 5) (2) max(4.3, 5.6) (3) max(4, 5.5) (4) max&lt;double&gt;(4, 5.5)`, kw: ["(3) Error", "no automatic type conversion"], a: `(1) OK, T=int (2) OK, T=double (3) <b>Error</b> (4) OK<br>→ <b>No automatic type conversion</b> for template arguments (int와 double이 섞여 T 결정 불가)` },
    { id: "c06-5", type: "cmp", star: 3, q: `Function template vs class template: template argument inference?`, kw: ["function: compiler can infer", "class: must always specify", "List&lt;int&gt;"], a: `<b>Function template</b>: the compiler <b>can infer</b> the template arguments (max(4,5)).<br><b>Class template</b>: you must <b>always specify</b> them → <code>List primes;</code> Error, <code>List&lt;int&gt; primes;</code> OK.` },
    { id: "c06-6", type: "desc", star: 2, q: `Why is <code>create();</code> an error for <code>template &lt;class T&gt; T* create() {...}</code>? Fix it.`, kw: ["compiler cannot infer T from call", "create&lt;int&gt;()"], a: `The compiler must <b>infer the actual types from the call</b>, but there is no argument to infer T from.<br>Fix: <code>create&lt;int&gt;()</code> (similarly <code>f&lt;float&gt;()</code>)` },
    { id: "c06-7", type: "term", star: 2, q: `Class templates are particularly useful for defining ______ classes.`, kw: ["container"], a: `<b>container</b> classes (e.g. List&lt;T&gt;, Stack&lt;T&gt;) → store any type without "code reuse by copying"` },
    { id: "c06-8", type: "code", star: 3, exam: true, src: "2023·2019", q: `Fill in a generic Max using template.<pre>______ Max(______) { return ______; }
// Max(3,5) → 5, Max(5.6,4.3) → 5.6, Max('k','a') → k</pre>`, kw: ["template&lt;typename T&gt;", "T Max(T a, T b)", "(a > b) ? a : b"], a: `<pre>template&lt;typename T&gt;
T Max(T a, T b) { return (a &gt; b) ? a : b; }</pre>` },
    { id: "c06-9", type: "code", star: 3, exam: true, src: "2022", q: `Write a template function mySwap(x, y) that swaps two values of the same generic type.<br>mySwap(a,b); mySwap(c,d); → 4,3,2.3,3.5`, kw: ["template&lt;typename T&gt;", "T& x, T& y", "T t = x; x = y; y = t;"], a: `<pre>template&lt;typename T&gt;
void mySwap(T&amp; x, T&amp; y) { T t = x; x = y; y = t; }</pre><b>참조(&amp;) 빼먹으면 원본 안 바뀜!</b>` },
    { id: "c06-10", type: "code", star: 3, exam: true, src: "2025", q: `Write template function sort_and_getmin(x, y): rearrange so x holds the smaller and y the larger, then return the smaller. (no library functions)<br>x1=7,x2=3 → "3 7 3", s1="dog",s2="cat" → "cat dog cat"`, kw: ["T sort_and_getmin(T& x, T& y)", "if (x > y) swap", "return x"], a: `<pre>template&lt;typename T&gt;
T sort_and_getmin(T&amp; x, T&amp; y) {
  if (x &gt; y) { T t = x; x = y; y = t; }
  return x;
}</pre>` },
    { id: "c06-11", type: "code", star: 3, exam: true, src: "2024·2022", q: `Fill in the template Stack.<pre>Stack(int n) { size=n; top=0; ______ }
bool push(______);  // false if full
bool pop(______);   // false if empty</pre>`, kw: ["stackPtr = new T[size];", "push(const T& item)", "stackPtr[top++] = item", "item = stackPtr[--top]"], a: `<pre>stackPtr = new T[size];
bool push(const T&amp; item) {
  if (isFull()) return false;
  stackPtr[top++] = item; return true;
}
bool pop(T&amp; item) {
  if (isEmpty()) return false;
  item = stackPtr[--top]; return true;
}</pre>pop은 결과를 인자로 돌려줘야 하므로 <b>T&amp;</b>` },
    { id: "c06-12", type: "code", star: 2, exam: true, src: "2024", q: `Output?<pre>Stack&lt;int&gt; s1(5);
s1.push(5); s1.push(8); s1.push(7);
s1.pop(x); s1.pop(y); s1.pop(z);
cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; " " &lt;&lt; z;</pre>`, kw: ["7 8 5"], a: `<b>7 8 5</b> (LIFO: 마지막에 넣은 것이 먼저 나옴)` },
    { id: "c06-13", type: "desc", star: 1, q: `How do you define a class template member function outside the class?`, kw: ["template&lt;typename T&gt;", "thing&lt;T&gt;::"], a: `<pre>template&lt;typename T&gt;
T thing&lt;T&gt;::set_data(T data) { *x = data; }</pre>Must repeat the template header and use <code>ClassName&lt;T&gt;::</code>.` }
  ]
});
