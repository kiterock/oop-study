CHAPTERS.push({
  id: "c04",
  short: "04 참조·인자",
  title: "OOP04 후반 — friend/static, Reference, Argument Passing, Copy-On-Write",
  readMin: 7,
  summary: `
<h3><span class="s3">★★★</span> Reference (참조)</h3>
<ul>
<li><b>reference = an alias for an object</b> (기존 객체의 별칭) — 2025 빈칸 (s), 2016</li>
<li>pass-by-reference에 주로 사용 → 큰 인자를 값으로 넘길 때의 run-time 비용(복사) 제거</li>
<li>parameter, return value, variable 모두 reference로 선언 가능. 함수가 reference를 리턴하면 lvalue → <code>v[3] = 100;</code></li>
<li><b>reference vs pointer</b>: 둘 다 비슷하게 구현(const pointer처럼)되지만
  <ul><li>reference는 <b>반드시 실제 객체를 가리킴</b> (null reference 없음)</li>
  <li>pointer는 0(NULL) 등 객체가 아닌 것도 가리킬 수 있음 → null 체크 필요</li>
  <li>→ reference가 <b>safer, less ambiguous, more restricted</b></li></ul></li>
</ul>

<h3><span class="s3">★★★</span> * 와 &amp; 의 의미 (2022·2023 코드 문제)</h3>
<table>
<tr><th>코드</th><th>의미 (영어 답)</th></tr>
<tr><td><code>int* y;</code></td><td>y is a <b>pointer to int</b> (declares a pointer variable)</td></tr>
<tr><td><code>int&amp; z = x;</code></td><td>z is a <b>reference (alias) to x</b></td></tr>
<tr><td><code>y = &amp;x;</code></td><td><b>address-of</b> operator: y gets the address of x</td></tr>
<tr><td><code>*y * x</code></td><td>첫 * = <b>dereference</b> (value pointed by y), 둘째 * = <b>multiplication</b></td></tr>
</table>
<p>핵심: y=&amp;x, z=x의 참조 → <b>x, *y, z는 모두 같은 메모리</b>. 셋 중 아무거나 바꾸면 다 바뀜. <code>int w = *y;</code> 같은 일반 변수는 그 순간 값만 복사.</p>

<h3><span class="s3">★★★</span> Argument Passing Modes (거의 매년)</h3>
<table>
<tr><th>형태</th><th>장점</th><th>단점</th></tr>
<tr><td><code>f(T arg)</code> 값</td><td><b>Safety</b>: 복사본으로 작업 → 원본 안 바뀜</td><td>큰 객체면 복사 비용 (slow, memory)</td></tr>
<tr><td><code>f(T&amp; arg)</code> 참조</td><td><b>Efficiency</b>: 복사 없음 / <b>원본 수정 가능</b></td><td>원본이 실수로 바뀔 수 있음</td></tr>
<tr><td><code>f(const T&amp; arg)</code></td><td>복사 없음 + <b>수정 불가(read-only, safety)</b></td><td>-</td></tr>
<tr><td><code>f(T* argp)</code> 포인터</td><td>-</td><td>NULL일 수 있음</td></tr>
</table>
<ul>
<li>Avoid passing <b>large objects by value</b> (복사 비용). primitive/작은 객체는 값 전달 (pass-by-value is safer)</li>
<li>Do not ever use pass-by-reference (without const) for <b>read-only parameters</b></li>
<li>Use <b>const</b> wherever possible → more robust</li>
<li>Don't pass <b>pointers</b> when you mean objects: pointer는 NULL 가능, <b>there is no null reference</b>; reference 전달은 ownership을 넘기지 않음</li>
</ul>

<h3>★★ friend / static (중간 범위지만 기말에 나옴: 2024·2017·2016)</h3>
<ul>
<li><b>friend</b> function of a class has the right to <b>access the non-public (private/protected) members</b> of the class. <code>friend class ClassTwo;</code> → ClassTwo의 모든 멤버함수가 friend</li>
<li><b>static</b> member: <b>all instances share the same value (one per class)</b>. static method는 non-static 멤버 접근 불가</li>
<li>const member function: 데이터 멤버를 수정 안 함 (read-only), 컴파일러가 강제</li>
</ul>

<h3>★★ Advanced Guidelines</h3>
<ul>
<li><b>Never return a reference (or pointer) to a local object</b> → 함수 끝나면 지역변수 소멸 → dangling</li>
<li><b>Copy-On-Write</b>: 큰 객체 복사가 잦으면 비쌈 → <b>allocate new memory only when writing</b>, 그 전엔 원본과 데이터를 <b>share</b>, <b>reference count (use count)</b> 유지</li>
<li>TString 예: s, k, m이 같은 문자열 공유(use_count=3) → s.to_lower() (쓰기) → s만 새 메모리 (기존 use_count=2, 새 것 1)</li>
</ul>`,
  cards: [
    { id: "c04-1", type: "term", star: 3, exam: true, src: "2025·2016", q: `In C++, a reference is ______ for an existing object or variable.`, kw: ["an alias"], a: `<b>an alias</b> (another name for the object)<br>참조 = 기존 객체의 별칭. 주로 pass-by-reference에 사용` },
    { id: "c04-2", type: "cmp", star: 3, q: `Reference vs pointer: what is the key difference, and which is safer?`, kw: ["must refer to an actual object", "pointer can be NULL(0)", "reference is safer"], a: `A reference <b>must refer to an actual object</b>; a pointer can be <b>NULL (0)</b> or point to non-objects.<br>→ References are <b>safer, less ambiguous, more restricted</b> (no null check needed).<br>참조는 반드시 실제 객체, 포인터는 NULL 가능 → 참조가 더 안전` },
    { id: "c04-3", type: "desc", star: 3, exam: true, src: "2023·2022", q: `What does each symbol mean?<br>(1) <code>int* y;</code> (2) <code>int&amp; z = x;</code> (3) <code>y = &amp;x;</code> (4) the two * in <code>*y*x</code>`, kw: ["pointer declaration", "reference (alias)", "address-of", "dereference / multiplication"], a: `(1) y is a <b>pointer to int</b><br>(2) z is a <b>reference (alias) of x</b><br>(3) <b>address-of</b> operator (y gets the address of x)<br>(4) first * = <b>dereference</b> (value pointed by y), second * = <b>multiplication</b><br>선언문의 * = 포인터 타입, 식의 * = 역참조 / 곱셈` },
    { id: "c04-4", type: "code", star: 3, exam: true, src: "2022", q: `Output of line 9?<pre>1: int x=5;
2: int* y;
3: int&amp; z=x;
4: y=&amp;x;
5: int w=*y;
6: x=9;
7: z=*y*x;
8: x++;
9: cout &lt;&lt; x &lt;&lt; " " &lt;&lt; *y &lt;&lt; " " &lt;&lt; z &lt;&lt; " " &lt;&lt; w;</pre>`, kw: ["82 82 82 5"], a: `<b>82 82 82 5</b><br>x, *y, z는 같은 메모리. w=*y → 5 (그 순간 값 복사). x=9 → z=9*9=81 → x++ → 82` },
    { id: "c04-5", type: "code", star: 3, exam: true, src: "2023", q: `Output of line 11?<pre>1:  int x=8;
2:  int* y;
3:  y=&amp;x;
4:  int&amp; z=x;
5:  int&amp; w=z;
6:  w=*y*x;
7:  z++;
8:  int u = w;
9:  *y=x+5;
10: w = x + *y;
11: cout &lt;&lt; "u=" &lt;&lt; u &lt;&lt; " x=" &lt;&lt; x &lt;&lt; " *y=" &lt;&lt; *y &lt;&lt; " z=" &lt;&lt; z &lt;&lt; " w=" &lt;&lt; w;</pre>`, kw: ["u=65 x=140 *y=140 z=140 w=140"], a: `<b>u=65 x=140 *y=140 z=140 w=140</b><br>x, *y, z, w 전부 같은 메모리 (w는 z의 참조 = x의 참조).<br>w=8*8=64 → z++ 65 → u=65(복사) → *y=70 → w=70+70=140` },
    { id: "c04-6", type: "desc", star: 3, exam: true, src: "2025·2024·2022", q: `Two purposes (benefits) of using & in <code>void f(T&amp; arg)</code> compared to <code>void f(T arg)</code>?`, kw: ["Efficiency: no copy", "Can modify the caller's argument"], a: `1. <b>Efficiency</b>: no copy of the argument is made (fast, saves memory for large objects).<br>2. <b>Modify the argument</b>: changes inside the function affect the caller's variable.<br>복사 안 함(빠름) / 원본 수정 가능` },
    { id: "c04-7", type: "desc", star: 3, exam: true, src: "2025·2022", q: `Advantage of <code>void f(T arg)</code> compared to <code>void f(T&amp; arg)</code>? And advantage of <code>void f(const T&amp; arg)</code> compared to <code>void f(T&amp; arg)</code>?`, kw: ["T: Safety, works on a copy", "const T&: Safety, cannot modify"], a: `f(T): <b>Safety</b> — the function works on a copy, so the original cannot change.<br>f(const T&amp;): <b>Safety (read-only)</b> — const prevents modifying the argument (still no copy).<br>값전달=복사본이라 안전 / const 참조=수정 불가라 안전 + 복사 없음` },
    { id: "c04-8", type: "desc", star: 2, exam: true, src: "2019", q: `What is the disadvantage of call-by-value for large objects?`, kw: ["the whole object is copied", "slow, more memory"], a: `The whole object is <b>copied</b> → <b>slow and uses more memory</b> (run-time cost).<br>→ "Avoid passing large objects by value." 작은 객체/기본 타입은 값 전달이 safer` },
    { id: "c04-9", type: "desc", star: 2, q: `Why "don't pass pointers when you mean to pass objects"?`, kw: ["pointer can be NULL", "no null reference", "no ownership transfer"], a: `A pointer can be <b>NULL</b>, but <b>there is no null reference</b>. Passing a reference also does <b>not transfer ownership</b> of the object to the callee.<br>→ 객체를 넘길 땐 (const) reference 사용` },
    { id: "c04-10", type: "desc", star: 2, q: `Guideline for read-only parameters? (which passing mode must never be used)`, kw: ["never pass by non-const reference", "use const T&"], a: `<b>Do not ever use pass-by-reference without const</b> for read-only parameters → use <b>const T&amp;</b> (or by value for small types).<br>Use const qualifiers wherever possible → more robust` },
    { id: "c04-11", type: "term", star: 3, exam: true, src: "2024·2017·2016", q: `A ______ function of a class has the right to access the non-public members of the class.`, kw: ["friend"], a: `<b>friend</b><br>2024 서술: "Lets a non-member function or class access private (non-public) members." / <code>friend class ClassTwo;</code> → ClassTwo의 모든 멤버함수가 friend` },
    { id: "c04-12", type: "term", star: 2, exam: true, src: "2017", q: `______ member variables of a class are shared by all instances (one per class).`, kw: ["static"], a: `<b>static</b> — all instances share the same value. A static method cannot access non-static data/functions.` },
    { id: "c04-13", type: "desc", star: 2, q: `Why should you never return a reference (or pointer) to a local object?`, kw: ["local destroyed at function end", "dangling reference"], a: `The local object is <b>destroyed when the function returns</b> → the reference/pointer becomes <b>dangling</b> (refers to invalid memory).<br>지역 변수는 함수 끝나면 사라짐` },
    { id: "c04-14", type: "term", star: 2, q: `What is Copy-On-Write?`, kw: ["allocate new memory only when writing", "share data", "reference (use) count"], a: `<b>Allocate new memory only when writing</b>; otherwise <b>share the data</b> between the original and the new object, keeping a <b>reference count (use count)</b>.<br>목적: 큰 객체 복사/삭제 비용 절감. TString: 3개 공유(use_count=3) → s에 쓰기 → s만 새 메모리 (2 / 1)` },
    { id: "c04-15", type: "term", star: 1, q: `What is a const member function?`, kw: ["does not modify data members", "read-only", "enforced by compiler"], a: `A member function that <b>does not modify any data members</b> of the object (read-only), <b>enforced by the compiler</b>. 장점: safety, readability.<br>예: <code>int rank() const { return rankValue; }</code>` },
    { id: "c04-16", type: "term", star: 1, q: `Why can a function return a reference, as in <code>v[3] = 100;</code>?`, kw: ["returns an lvalue"], a: `Returning a reference gives an <b>lvalue</b>, so it can appear on the left of an assignment (<code>v.operator[](3) = 100</code>).` }
  ]
});
