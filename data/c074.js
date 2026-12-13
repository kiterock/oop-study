CHAPTERS.push({
  id: "c074",
  short: "07-4 Functor",
  title: "OOP07-4 — Functor (Function Object) — 2024·2025 12점 코드",
  readMin: 4,
  summary: `
<h3><span class="s3">★★★</span> Functor 정의</h3>
<ul>
<li><b>Functor (function object)</b>: an <b>object of a C++ class that overloads operator()</b></li>
<li>an object that is able to be <b>called as if it were a function</b> (2023 빈칸 a)</li>
<li>함수나 함수 포인터처럼 사용, 주로 <b>STL algorithm</b>에 넘김</li>
<li><code>MyFunctor(10);</code> == <code>MyFunctor.operator()(10);</code></li>
<li><code>transform(arr, arr+n, arr, increment(to_add));</code> == <code>increment obj(to_add); transform(arr, arr+n, arr, obj);</code> (임시 객체 생성 후 전달)</li>
<li>장점(함수 대비): 객체라서 <b>상태(val)</b>를 가질 수 있음 → 생성자로 값 바꿔가며 재사용</li>
</ul>

<h3><span class="s3">★★★</span> 2024·2025 myclass (그대로 외우기)</h3>
<pre>class myclass {
  int val;
public:
  myclass(int n) : val(n) {}
  int operator()(int x) { return x + val; }
};
// 2025 (b): 4 5 6 ... → 9 10 11 12 13 14 15 (+5)
transform(arr, arr+Size, arr, myclass(5));</pre>
<p>X1(1) → 2..8, X2(2) → 4..10, X3(100) → 103, 마지막 +5 → 9..15</p>

<h3>★★ functor2.cpp 출력</h3>
<p>arr {1,2,3,4,5}, MyClass(3) → <b>4 5 6 7 8</b> / MyClass() (val=10) → <b>14 15 16 17 18</b> / MyClass(100) → <b>114 115 116 117 118</b> / myfunctor(100) → <b>103</b></p>

<h3>★★ sort에 functor 넘기기</h3>
<pre>class MyFunct {
public:
  bool operator()(const Student&amp; a, const Student&amp; b) {
    return a.getID() &lt; b.getID();
  }
};
sort(v.begin(), v.end(), MyFunct());</pre>`,
  cards: [
    { id: "c074-1", type: "term", star: 3, exam: true, src: "2023", q: `______, also known as a function object, is an object that is able to be called as if it were a function.`, kw: ["Functor"], a: `<b>Functor</b>` },
    { id: "c074-2", type: "term", star: 3, q: `How is a functor defined in C++? Give the syntax.`, kw: ["object of a class that overloads operator()"], a: `An <b>object of a C++ class that overloads operator()</b>.<pre>class MyClass {
public:
  returntype operator()(...) { /* body */ }
};</pre>` },
    { id: "c074-3", type: "desc", star: 2, q: `What is <code>MyFunctor(10);</code> the same as? And <code>transform(arr, arr+n, arr, increment(to_add));</code>?`, kw: ["MyFunctor.operator()(10)", "creates a temporary object, then passes it"], a: `<code>MyFunctor.operator()(10);</code><br>= <code>increment obj(to_add); transform(arr, arr+n, arr, obj);</code> (create the object, then pass it)` },
    { id: "c074-4", type: "code", star: 3, exam: true, src: "2025·2024", q: `Write class myclass so that:<pre>int arr[] = {1,2,3,4,5,6,7};
myclass X1(1), X2(2), X3(3);
transform(arr, arr+Size, arr, X1); // 2 3 4 5 6 7 8
transform(arr, arr+Size, arr, X2); // 4 5 6 7 8 9 10
cout &lt;&lt; X3(100);                    // 103</pre>`, kw: ["int val;", "myclass(int n) : val(n) {}", "int operator()(int x) { return x + val; }"], a: `<pre>class myclass {
  int val;
public:
  myclass(int n) : val(n) {}
  int operator()(int x) { return x + val; }
};</pre>` },
    { id: "c074-5", type: "code", star: 3, exam: true, src: "2025", q: `Continuing: arr is now 4 5 6 7 8 9 10. Fill in the transform call so the output becomes <b>9 10 11 12 13 14 15</b>.<pre>transform(______);</pre>`, kw: ["arr, arr+Size, arr, myclass(5)"], a: `<code>transform(arr, arr+Size, arr, myclass(5));</code><br>(임시 객체 myclass(5) 사용. X1/X2 조합도 가능하지만 +5 한 번이 깔끔)` },
    { id: "c074-6", type: "code", star: 2, q: `Output? (MyClass(int n): val(n), MyClass(): val(10), operator()(x) returns x+val)<pre>MyClass myfunctor(3); int arr[] = {1,2,3,4,5};
transform(arr,arr+5,arr,myfunctor);    // line 1
transform(arr,arr+5,arr,MyClass());    // line 2
transform(arr,arr+5,arr,MyClass(100)); // line 3
cout &lt;&lt; myfunctor(100);                // line 4</pre>`, kw: ["4 5 6 7 8", "14 15 16 17 18", "114 115 116 117 118", "103"], a: `<b>4 5 6 7 8</b><br><b>14 15 16 17 18</b><br><b>114 115 116 117 118</b><br><b>103</b>` },
    { id: "c074-7", type: "code", star: 2, q: `Write a functor MyFunct to sort Students by ID ascending: <code>sort(v.begin(), v.end(), MyFunct());</code>`, kw: ["bool operator()(const Student& a, const Student& b)", "return a.getID() &lt; b.getID();"], a: `<pre>class MyFunct {
public:
  bool operator()(const Student&amp; a, const Student&amp; b) {
    return a.getID() &lt; b.getID();
  }
};</pre>` }
  ]
});
