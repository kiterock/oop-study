CHAPTERS.push({
  id: "c083",
  short: "08-3 Smart Ptr·RAII",
  title: "OOP08-3 — Smart Pointers (unique_ptr, shared_ptr) & RAII",
  readMin: 5,
  summary: `
<p class="muted">신규 범위. 서술형 정의, 장점 나열에 대비</p>

<h3><span class="s3">★★★</span> Smart pointers</h3>
<ul>
<li><b>Automatically deallocate memory when the pointer variable is destructed</b> (e.g. function return)</li>
<li>Meaningful with <b>dynamic memory allocation</b>. <code>#include &lt;memory&gt;</code> 필요</li>
<li>Well-known example of <b>RAII</b></li>
</ul>
<table>
<tr><th></th><th>unique_ptr&lt;T&gt;</th><th>shared_ptr&lt;T&gt;</th></tr>
<tr><td>ownership</td><td><b>exclusive ownership</b></td><td><b>shared ownership with reference counting</b></td></tr>
<tr><td>allocation</td><td><code>make_unique&lt;T&gt;(10)</code></td><td><code>make_shared&lt;T&gt;(10)</code></td></tr>
<tr><td><code>q = p;</code></td><td><b>Error</b> (sharing not allowed) → <code>q = std::move(p);</code></td><td>OK (sharing allowed)</td></tr>
</table>
<ul>
<li><code>auto p = make_unique&lt;int&gt;(10); auto q = std::move(p);</code> — auto 사용 가능</li>
<li>raw pointer: <code>int* q = p;</code> 공유 가능 → <b>double deletion</b> 주의, delete 직접</li>
<li>g3: <code>shared_ptr p = make_shared(10); q = p; *p = 20;</code> → *p, *q 모두 <b>20</b> (같은 메모리)</li>
</ul>

<h3><span class="s3">★★★</span> Advantages of smart pointers (6개)</h3>
<ol>
<li><b>Automatic memory deallocation</b></li>
<li><b>Prevention of many memory leaks</b></li>
<li><b>Reduced risk of double deletion</b></li>
<li><b>Explicit ownership management</b></li>
<li><b>Improved code maintainability</b></li>
<li><b>Improved exception safety</b></li>
</ol>

<h3><span class="s3">★★★</span> RAII (Resource Acquisition Is Initialization)</h3>
<ul>
<li>A C++ programming technique that <b>ties the lifetime of a resource to the lifetime of an object</b></li>
<li>When an object is destroyed, <b>its destructor automatically releases the resources it owns</b></li>
<li>Basic idea: <b>Constructor acquires</b> a resource / <b>Destructor releases</b> it / <b>object lifetime determines resource lifetime</b></li>
<li>Problem it solves: forgetting resource release → <b>memory leaks</b> (memory) / <b>deadlock</b> (general resource, e.g. lock). 예: <code>new int[100]</code> 후 중간 <code>return</code> → leak. <code>vector&lt;int&gt; v(100)</code>이면 자동 해제</li>
<li>Benefits: automatic resource management, prevention of resource leaks, improved code simplicity/maintainability</li>
<li>Examples: <b>smart pointers</b> (unique_ptr, shared_ptr, make_unique, make_shared), <b>std::vector, std::string</b>, <b>std::fstream</b>, <b>std::lock_guard</b></li>
</ul>`,
  cards: [
    { id: "c083-1", type: "term", star: 3, q: `What is a smart pointer? Which header is needed?`, kw: ["automatically deallocates memory when the pointer variable is destructed", "#include &lt;memory&gt;"], a: `A pointer that <b>automatically deallocates memory when the pointer variable is destructed</b> (e.g. function return). Meaningful with dynamic memory allocation. Needs <code>#include &lt;memory&gt;</code>.` },
    { id: "c083-2", type: "cmp", star: 3, q: `unique_ptr vs shared_ptr? (ownership, allocation function)`, kw: ["unique_ptr: exclusive ownership, make_unique", "shared_ptr: shared ownership with reference counting, make_shared"], a: `<b>unique_ptr&lt;T&gt;</b>: <b>exclusive ownership</b>; allocate with <code>make_unique&lt;T&gt;</code>.<br><b>shared_ptr&lt;T&gt;</b>: <b>shared ownership with reference counting</b>; allocate with <code>make_shared&lt;T&gt;</code>.` },
    { id: "c083-3", type: "code", star: 3, q: `<code>unique_ptr&lt;int&gt; p = make_unique&lt;int&gt;(10);</code><br>Is <code>unique_ptr&lt;int&gt; q = p;</code> OK? How do you hand p over to q?`, kw: ["Error: sharing not allowed", "unique_ptr&lt;int&gt; q = std::move(p);"], a: `<b>Compile error</b> — sharing (copy) is not allowed for unique_ptr.<br><code>unique_ptr&lt;int&gt; q = std::move(p);</code> (ownership transfer)` },
    { id: "c083-4", type: "code", star: 2, q: `Output?<pre>shared_ptr&lt;int&gt; p = make_shared&lt;int&gt;(10);
shared_ptr&lt;int&gt; q = p;
*p = 20;
cout &lt;&lt; *p &lt;&lt; " " &lt;&lt; *q;</pre>`, kw: ["20 20"], a: `<b>20 20</b> — p and q share the same memory (sharing allowed for shared_ptr).` },
    { id: "c083-5", type: "desc", star: 3, q: `List the advantages of smart pointers.`, kw: ["automatic memory deallocation", "prevention of memory leaks", "reduced risk of double deletion", "explicit ownership management", "improved maintainability", "improved exception safety"], a: `① <b>Automatic memory deallocation</b> ② <b>Prevention of many memory leaks</b> ③ <b>Reduced risk of double deletion</b> ④ <b>Explicit ownership management</b> ⑤ <b>Improved code maintainability</b> ⑥ <b>Improved exception safety</b>` },
    { id: "c083-6", type: "cmp", star: 2, q: `Raw pointer vs unique_ptr in a function: what must you do with a raw pointer that you don't with unique_ptr?`, kw: ["raw: must delete manually, avoid double deletion", "unique_ptr: freed automatically at function return"], a: `<b>Raw pointer</b>: must call <code>delete</code> yourself; pointer sharing is allowed, so you must <b>avoid double deletion</b>.<br><b>unique_ptr</b>: memory is <b>freed automatically</b> when p is destructed (function return).` },
    { id: "c083-7", type: "term", star: 3, q: `What does RAII stand for, and what is it?`, kw: ["Resource Acquisition Is Initialization", "ties lifetime of resource to lifetime of object"], a: `<b>Resource Acquisition Is Initialization</b>: a C++ programming technique that <b>ties the lifetime of a resource to the lifetime of an object</b>. When an object is destroyed, <b>its destructor automatically releases the resources it owns</b>.` },
    { id: "c083-8", type: "desc", star: 3, q: `Basic idea of RAII: what do the constructor, the destructor, and the object lifetime do?`, kw: ["constructor acquires a resource", "destructor releases the resource", "object lifetime determines resource lifetime"], a: `<b>Constructor: acquires</b> a resource.<br><b>Destructor: releases</b> the resource.<br><b>Object lifetime determines resource lifetime</b>.` },
    { id: "c083-9", type: "desc", star: 3, q: `What problem does RAII solve? Give an example.`, kw: ["forgetting resource release", "memory leaks", "deadlock", "early return → leak"], a: `Forgetting to release a resource easily causes <b>memory leaks</b> (memory) or <b>deadlock</b> (general resources such as locks).<br>e.g. <code>int* p = new int[100]; if (cond) return; delete[] p;</code> → leak on early return. With <code>vector&lt;int&gt; v(100);</code> the memory is released automatically.` },
    { id: "c083-10", type: "desc", star: 2, q: `Benefits of RAII, and common RAII examples in modern C++?`, kw: ["automatic resource management", "prevention of resource leaks", "simplicity/maintainability", "smart pointers, vector, string, fstream, lock_guard"], a: `Benefits: <b>automatic resource management</b>, <b>prevention of resource leaks</b>, <b>improved code simplicity and maintainability</b>.<br>Examples: <b>smart pointers</b> (unique_ptr, shared_ptr), <b>std::vector, std::string</b>, <b>std::fstream</b>, <b>std::lock_guard</b>.` },
    { id: "c083-11", type: "term", star: 2, q: `Smart pointers are well-known examples of ______. unique_ptr has ______ ownership; shared_ptr has shared ownership with ______.`, kw: ["RAII", "exclusive", "reference counting"], a: `<b>RAII</b> / <b>exclusive</b> / <b>reference counting</b>` }
  ]
});
