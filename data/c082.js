CHAPTERS.push({
  id: "c082",
  short: "08-2 Move",
  title: "OOP08-2 — Move Semantics, rvalue Reference (T&&), std::move",
  readMin: 5,
  summary: `
<p class="muted">신규 범위라 기출이 없음. 정의 문장, 시그니처, move2 출력 위주</p>

<h3><span class="s3">★★★</span> Move semantics (move constructor / move assignment operator)</h3>
<ul>
<li>Lets you <b>transfer ownership of resources</b> (heap memory, file handles, locks…) <b>from a temporary object to another object</b>, <b>instead of making an expensive deep copy</b></li>
<li><b>Ownership</b>: who is responsible for managing a resource's lifetime (memory deallocation)</li>
<li>How: instead of allocating new memory and copying every element →
  <b>copy only pointers and variables (handles)</b>, then <b>reset the source object into an empty state</b></li>
<li>= <b>shallow copy with source reset</b>, <b>O(1)</b> time (no deep-copy overhead)</li>
<li>Uses the <b>rvalue reference</b> type</li>
</ul>
<pre>ClassName(ClassName&amp;&amp; other);              // move constructor
ClassName&amp; operator=(ClassName&amp;&amp; other);   // move assignment operator</pre>

<h3><span class="s3">★★★</span> lvalue / rvalue / rvalue reference</h3>
<ul>
<li><b>rvalue</b>: <b>temporary objects or expressions that are about to be destroyed</b> (7, x+5)</li>
<li><code>x + 5 = y;</code> → <b>Error</b> (rvalue에는 대입 불가)</li>
<li><b>rvalue reference (T&amp;&amp;)</b>: <b>binds to rvalues</b> → temporaries와 persistent objects 구분<br>
<code>void foo(T&amp;)</code> for named lvalues / <code>void foo(T&amp;&amp;)</code> for temporaries</li>
<li><code>void f(int&amp;&amp; x)</code>: <code>f(y)</code> <b>Error</b> (y는 lvalue), <code>f(10)</code> OK, <code>f(y+8)</code> OK</li>
<li>곧 사라질 객체에 바인딩되므로 → move ctor/assignment가 내부 자원을 <b>safely steal</b> 가능</li>
</ul>

<h3><span class="s3">★★★</span> std::move</h3>
<ul>
<li><b>simply type-casts into an rvalue reference</b> → indicates the object "may be moved from"</li>
<li><b>does not actually move any data</b> (실제 이동은 move ctor/assignment가 함)</li>
</ul>
<pre>string des1(std::move(src));   // Move Constructor
string des2 = std::move(des1); // Move Constructor (선언과 동시 = 생성자)
string des3;
des3 = std::move(des2);        // Move Assignment Operator</pre>

<h3><span class="s3">★★★</span> move2.cpp (교수님 "important!!!!!!")</h3>
<pre>X a(10);           // Regular
X b(a);            // Copy Ctor      b=10
a.set(20);
X c = a;           // Copy Ctor      c=20
X g(30);           // Regular
g = a;             // Assignment     g=20
X d(std::move(a)); // Move Ctor      d=20, a 비워짐
X e = std::move(b);// Move Ctor      e=10, b 비워짐
X f(40);           // Regular
f = std::move(c);  // Move Assign    f=20, c 비워짐</pre>
<p>get()은 data가 nullptr이면 0 → <b>a:0 b:0 c:0 d:20 e:10 f:20 g:20</b></p>`,
  cards: [
    { id: "c082-1", type: "term", star: 3, q: `What is move semantics (move constructor / move assignment operator)?`, kw: ["transfer ownership of resources", "from a temporary object to another object", "instead of expensive deep copy"], a: `It lets you <b>transfer ownership of resources</b> (heap memory, file handles, locks) <b>from a temporary object to another object instead of making an expensive deep copy</b>.` },
    { id: "c082-2", type: "term", star: 2, q: `In move semantics, what does "ownership" mean?`, kw: ["who is responsible for managing a resource's lifetime (deallocation)"], a: `<b>Who is responsible for managing a resource's lifetime</b> (memory deallocation).` },
    { id: "c082-3", type: "desc", star: 3, q: `How does a move constructor work, and what is its time complexity?`, kw: ["copy only pointers/handles (shallow copy)", "reset source into empty state", "O(1)"], a: `Instead of allocating new memory and copying every element, it <b>copies only pointers and variables (handles)</b> and <b>resets the source object into an empty state</b> (shallow copy with source reset). <b>O(1)</b> — no deep-copy overhead.` },
    { id: "c082-4", type: "code", star: 3, q: `Write the declarations of the move constructor and the move assignment operator for ClassName.`, kw: ["ClassName(ClassName&& other);", "ClassName& operator=(ClassName&& other);"], a: `<pre>ClassName(ClassName&amp;&amp; other);
ClassName&amp; operator=(ClassName&amp;&amp; other);</pre>` },
    { id: "c082-5", type: "term", star: 3, q: `What is an rvalue? Is <code>x + 5 = y;</code> OK?`, kw: ["temporary objects/expressions about to be destroyed", "Error: cannot assign to rvalue"], a: `<b>Temporary objects or expressions that are about to be destroyed</b> (e.g. 7, x+5).<br><code>x + 5 = y;</code> → <b>Error</b>: you cannot assign a value to an rvalue.` },
    { id: "c082-6", type: "term", star: 3, q: `What does an rvalue reference (T&amp;&amp;) bind to, and why is it needed?`, kw: ["binds to rvalues", "distinguish temporaries from persistent objects", "enables move semantics (steal resources safely)"], a: `It <b>binds to rvalues</b>, so it <b>distinguishes temporaries from persistent objects</b> (<code>foo(T&amp;)</code> for named lvalues, <code>foo(T&amp;&amp;)</code> for temporaries).<br>Because the object is about to go away, a move ctor/assignment can <b>safely steal its internal resources</b> instead of copying → <b>enables move semantics</b>.` },
    { id: "c082-7", type: "code", star: 3, q: `<code>void f(int&amp;&amp; x);</code> <code>int y = 7;</code> Which calls are OK? <code>f(y);</code> <code>f(10);</code> <code>f(y+8);</code>`, kw: ["f(y) Error (lvalue)", "f(10) OK", "f(y+8) OK"], a: `<code>f(y)</code> <b>Error</b> — y is an lvalue.<br><code>f(10)</code> <b>OK</b>, <code>f(y+8)</code> <b>OK</b> — rvalues.` },
    { id: "c082-8", type: "term", star: 3, q: `What does std::move(t) do? Does it move data?`, kw: ["type cast into rvalue reference", "indicates t may be moved from", "does not actually move any data"], a: `It <b>simply type-casts t into an rvalue reference</b> to indicate that t <b>may be "moved from"</b>. It <b>does not actually move any data</b>.` },
    { id: "c082-9", type: "code", star: 3, q: `Which function is called on each line?<pre>string src = "Hello";
string des1(std::move(src));   // (1)
string des2 = std::move(des1); // (2)
string des3;
des3 = std::move(des2);        // (3)</pre>`, kw: ["(1) move constructor", "(2) move constructor", "(3) move assignment operator"], a: `(1) <b>Move constructor</b> (2) <b>Move constructor</b> (declaration + initialization) (3) <b>Move assignment operator</b>` },
    { id: "c082-10", type: "code", star: 3, q: `X holds <code>int* data</code>. Move ctor/assignment set <code>other.data = nullptr</code>; <code>get()</code> returns 0 if data is null. Output of a~g?<pre>X a(10);  X b(a);  a.set(20);
X c = a;  X g(30);  g = a;
X d(std::move(a));
X e = std::move(b);
X f(40);  f = std::move(c);</pre>`, kw: ["a:0 b:0 c:0", "d:20 e:10", "f:20 g:20"], a: `<b>a:0 b:0 c:0 d:20 e:10 f:20 g:20</b><br>b는 a.set(20) 전에 복사돼서 10 → e=10. a, b, c는 move 당해서 0` },
    { id: "c082-11", type: "desc", star: 2, q: `In move2.cpp, which special function does each line call? <code>X b(a);</code> <code>X c = a;</code> <code>g = a;</code> <code>X d(std::move(a));</code> <code>f = std::move(c);</code>`, kw: ["Copy Constructor ×2", "Assignment Operator", "Move Constructor", "Move Assignment Operator"], a: `<code>X b(a)</code>, <code>X c = a</code>: <b>Copy Constructor</b><br><code>g = a</code>: <b>Assignment Operator</b><br><code>X d(std::move(a))</code>: <b>Move Constructor</b><br><code>f = std::move(c)</code>: <b>Move Assignment Operator</b>` },
    { id: "c082-12", type: "cmp", star: 2, q: `Copy constructor vs move constructor?`, kw: ["copy: const T&, deep copy, source unchanged", "move: T&&, shallow copy + reset source, O(1)"], a: `<b>Copy</b>: <code>X(const X&amp;)</code>, allocates new memory and deep-copies; source unchanged.<br><b>Move</b>: <code>X(X&amp;&amp;)</code>, copies pointers only and resets the source to empty; O(1).` }
  ]
});
