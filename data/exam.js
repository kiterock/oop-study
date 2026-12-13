CHAPTERS.push({
  id: "ex",
  short: "족보 빈칸",
  title: "족보 빈칸 · 서술 문장 모음 (2022~2025 중심, 2019 보조)",
  readMin: 12,
  summary: `
<h3><span class="s3">★★★</span> 시험 구조 (최근 4년)</h3>
<ul>
<li>2페이지, 6~8문제, 100점, 80분. <b>답은 영어</b> (2025: 정자체 block letters 필수, 필기체 금지)</li>
<li>약 50점: <b>빈칸 채우기 + 짧은 영어 서술(단어 수 제한)</b> → 슬라이드 문장 그대로 나옴</li>
<li>약 50점: 코드 (상속 출력 추적 18~26점, 템플릿 코드, functor 12점)</li>
<li>올해 공지: <b>modern C++ (auto, range-for, lambda, move, smart pointer), functor, coding</b> 포함</li>
</ul>

<h3><span class="s3">★★★</span> 연도별 개념 문제</h3>
<table>
<tr><th>주제</th><th>22</th><th>23</th><th>24</th><th>25</th></tr>
<tr><td>abstract class 성질/목적</td><td>O</td><td>O</td><td>O</td><td>O</td></tr>
<tr><td>dynamic binding / virtual function</td><td>O</td><td>O</td><td></td><td>O</td></tr>
<tr><td>container / iterator 정의·장점</td><td>O</td><td>O</td><td>O</td><td>O</td></tr>
<tr><td>f(T) vs f(T&amp;) vs f(const T&amp;)</td><td>O</td><td></td><td>O</td><td>O</td></tr>
<tr><td>private vs protected</td><td>O</td><td></td><td>O</td><td>O</td></tr>
<tr><td>priority queue 정의</td><td>O</td><td></td><td></td><td>O</td></tr>
<tr><td>vector (contiguous/size/capacity/max_size), array vs vector</td><td></td><td>O</td><td>O</td><td></td></tr>
<tr><td>template instantiation</td><td></td><td></td><td>O</td><td>O</td></tr>
<tr><td>IS-A / reference = alias / lambda</td><td></td><td></td><td>O</td><td>O</td></tr>
<tr><td>functor / transform</td><td></td><td>O</td><td>O(코드)</td><td>O(코드)</td></tr>
</table>

<h3><span class="s3">★★★</span> 외워둘 영어 답안 문장 (단어 수 제한용)</h3>
<table>
<tr><th>질문</th><th>답안</th></tr>
<tr><td>f(T) 장점 (vs T&amp;)</td><td><b>Safety</b> — works on a copy; original cannot change.</td></tr>
<tr><td>f(T&amp;) 장점 1 (vs T)</td><td><b>Efficiency (speed)</b> — no copy of argument is made.</td></tr>
<tr><td>f(T&amp;) 장점 2 (vs T)</td><td><b>Modify argument</b> — changes are visible to the caller.</td></tr>
<tr><td>f(const T&amp;) 장점 (vs T&amp;)</td><td><b>Safety (read-only)</b> — const prevents modifying the argument.</td></tr>
<tr><td>private</td><td>accessible only within <b>the class itself</b> (its member functions)</td></tr>
<tr><td>protected</td><td>accessible within <b>the class and its derived (child) classes</b></td></tr>
<tr><td>priority queue</td><td>each element has a priority; <b>the highest-priority element is removed first</b></td></tr>
<tr><td>friend</td><td>lets a non-member function/class <b>access private (non-public) members</b></td></tr>
<tr><td>template instantiation</td><td><b>the compiler creates a specific function/class from a template</b></td></tr>
</table>

<h3><span class="s3">★★★</span> 상속 출력 추적 공식</h3>
<ul>
<li><b>객체.함수()</b> → 그 객체 타입의 함수</li>
<li><b>포인터-&gt;함수() / 참조.함수()</b> → <b>선언된 타입(포인터 타입) 클래스</b>에서 그 함수가 virtual인지 확인
  <ul><li>non-virtual → 선언 타입의 함수 / virtual → 실제 객체의 함수</li>
  <li>부모에서 virtual이면 자식에서 키워드 없어도 virtual</li></ul></li>
<li>생성자: 초기화 리스트에 base 생성자 없으면 <b>base 기본 생성자 먼저</b> 실행. 출력 후 v++ 같은 변경 꼭 반영</li>
<li><b>값 전달(f(B obj))</b>은 복사본 → 원본 값 안 바뀜. 포인터/참조 전달은 원본이 바뀜</li>
</ul>`,
  cards: [
    { id: "ex-1", type: "term", star: 3, exam: true, src: "2025", q: `Fill in the blanks.<br>An abstract class contains at least one (a). Objects of an abstract class cannot be (b) directly. However, (c) and (d) to abstract class types are still legal. An abstract class can only be used as (e) class. One of the main purposes is to delegate (f) responsibility to the derived class.`, kw: ["pure virtual function", "created", "pointers", "references", "base", "implementation"], a: `(a) <b>pure virtual function</b> (b) <b>created</b> (c) <b>pointers</b> (d) <b>references</b> (e) <b>a base</b> (f) <b>implementation</b><br>순수 가상 함수 / 생성 / 포인터·참조는 허용 / 기반 클래스로만 / 구현 책임을 자식에게 위임` },
    { id: "ex-2", type: "term", star: 3, exam: true, src: "2025", q: `In C++ STL, one of the main advantages of iterators is to separate (g) from (h). This means iterators make (g) independent of (h), which significantly reduces the complexity of the STL library.`, kw: ["algorithms", "containers"], a: `(g) <b>algorithms</b> (h) <b>containers</b><br>반복자는 알고리즘과 컨테이너를 분리 → 알고리즘이 컨테이너 종류에 독립적` },
    { id: "ex-3", type: "term", star: 3, exam: true, src: "2025", q: `In C++11 and later, (i) is a convenient way of defining an anonymous function object at the location where it is invoked or passed as (j) to a function. (i) is useful for (k), temporary and one-time-use functions, especially when used with (l), threads, or event handlers.`, kw: ["lambda function", "an argument", "short", "STL algorithms"], a: `(i) <b>lambda function (lambda expression)</b> (j) <b>an argument</b> (k) <b>short</b> (l) <b>STL algorithms</b> (e.g. sort, transform)<br>람다 = 이름 없는 함수 객체, 짧고 일회용, STL 알고리즘과 함께` },
    { id: "ex-4", type: "term", star: 3, exam: true, src: "2025·2024", q: `In C++, the process of creating a specific function or class from a template is called (m). This process is performed by (n).`, kw: ["template instantiation", "the compiler"], a: `(m) <b>template instantiation</b> (n) <b>the compiler</b><br>템플릿 인스턴스화, 컴파일러가 수행 (2024: "function template instantiation이 뭔지 12단어 이내" → <i>The compiler creates a specific function from the template for given types.</i>)` },
    { id: "ex-5", type: "term", star: 3, exam: true, src: "2025·2024", q: `(o) relationship: Say "A (o) B". If it sounds right to your ear, then class A can be made as (p) of class B.`, kw: ["IS-A", "a subclass"], a: `(o) <b>IS-A</b> ("A is-a B") (p) <b>a subclass</b> (child / derived class)<br>예: A dog is-a mammal (O), A car is-a engine (X → HAS-A)` },
    { id: "ex-6", type: "term", star: 3, exam: true, src: "2025·2023·2022", q: `One of the main advantages of dynamic binding is improved code (q) because dynamic binding allows us to add new classes to existing systems without (r) the existing code.`, kw: ["reusability / extensibility", "modifying"], a: `(q) <b>reusability</b> (또는 extensibility) (r) <b>modifying</b><br>2023: "(j) allows us to add new classes to existing systems without modifying the existing code" → <b>dynamic binding</b>` },
    { id: "ex-7", type: "term", star: 3, exam: true, src: "2025·2016", q: `In C++, a reference is (s) for an existing object or variable.`, kw: ["an alias"], a: `(s) <b>an alias</b> (another name)<br>참조 = 기존 객체의 별칭` },
    { id: "ex-8", type: "desc", star: 3, exam: true, src: "2025·2024·2022", q: `Compare (a) void f(T arg), (b) void f(T& arg), (c) void f(const T& arg).<br>(1) advantage of (a) vs (b) + why<br>(2) two advantages of (b) vs (a) + why<br>(3) advantage of (c) vs (b) + why<br>(1~2 words + under 8 words)`, kw: ["Safety", "Efficiency", "Modify argument", "Safety (read-only)"], a: `(1) <b>Safety</b> — function works on a copy of the argument.<br>(2) <b>Efficiency (speed)</b> — no copy of the argument is made.<br>&nbsp;&nbsp;&nbsp;&nbsp;<b>Modifiability</b> — function can change the caller's variable.<br>(3) <b>Safety</b> — const prevents modification of the argument.<br>값전달=복사본이라 안전 / 참조=복사 없음(빠름)+원본 수정 가능 / const 참조=복사 없음+수정 불가` },
    { id: "ex-9", type: "desc", star: 3, exam: true, src: "2025·2024·2022", q: `Fill in: In C++, private members are accessible only within (a), while protected members are accessible only within (b).`, kw: ["the class itself", "the class and its derived classes"], a: `(a) <b>the class itself</b> (its own member functions)<br>(b) <b>the class and its derived (child) classes</b><br>2022: Using protected instead of private means we have less <b>encapsulation</b> → use protected only where really necessary.` },
    { id: "ex-10", type: "desc", star: 3, exam: true, src: "2025·2022", q: `What is a priority queue? (less than 15 words)<br>"A priority queue is a queue data structure in which ..."`, kw: ["each element has a priority", "highest priority removed first"], a: `<b>each element has a priority, and the element with the highest priority is removed (served) first.</b><br>각 원소에 우선순위가 있고, 우선순위가 가장 높은 원소가 먼저 나옴 (FIFO 아님). 슬라이드엔 container adapter 이름으로만 나오지만 2번 출제됨` },
    { id: "ex-11", type: "term", star: 3, exam: true, src: "2024·2022", q: `In STL, a container manages storage space for its elements and provides member functions to access them, either directly or through (e).`, kw: ["iterators"], a: `(e) <b>iterators</b><br>2022 후속 문장: (iterators) provide common interface to step through the elements of any arbitrary type STL containers.` },
    { id: "ex-12", type: "term", star: 3, exam: true, src: "2024", q: `Just like arrays, C++ STL vectors use (j) storage locations for their elements, which means elements can be accessed using offsets on regular pointers, just as efficiently as in arrays. But unlike arrays, their (k) can change dynamically, with their storage being handled automatically by the container.`, kw: ["contiguous", "size"], a: `(j) <b>contiguous</b> (k) <b>size</b><br>연속 저장 / 크기가 동적으로 변함` },
    { id: "ex-13", type: "term", star: 3, exam: true, src: "2024", q: `One of the main advantages of STL iterators is that they make the STL algorithm functions (l) of the type of container used. This significantly reduces the complexity of the library.`, kw: ["independent"], a: `(l) <b>independent</b><br>알고리즘이 컨테이너 타입에 독립적` },
    { id: "ex-14", type: "term", star: 3, exam: true, src: "2024·2023·2022", q: `(m) is a holder object that stores a collection of other objects with any data types.`, kw: ["Container (class)"], a: `(m) <b>Container (container class)</b><br>2022는 반대로 "Container class is a holder object that stores ( )" → <b>a collection of other objects</b>` },
    { id: "ex-15", type: "term", star: 3, exam: true, src: "2024·2019", q: `A vector's member function (n) returns the size of the storage space currently allocated for the vector. A vector's member function (o) returns the theoretical limit on the size of the vector.`, kw: ["capacity()", "max_size()"], a: `(n) <b>capacity()</b> (o) <b>max_size()</b><br>size() = 현재 원소 개수 (2019 T/F: "size() returns allocated memory in bytes" → <b>FALSE</b>, number of elements)` },
    { id: "ex-16", type: "term", star: 3, exam: true, src: "2024", q: `(p) is a method of passing arguments to a function. In this method, a (q) of the actual parameter's value is passed to the function. This means that any (r) made to the value of the parameter inside the function do not affect the argument outside the function.`, kw: ["Pass-by-value", "copy", "changes"], a: `(p) <b>Pass-by-value (call-by-value)</b> (q) <b>copy</b> (r) <b>changes</b> (modifications)` },
    { id: "ex-17", type: "desc", star: 3, exam: true, src: "2024", q: `Under 12 English words each:<br>(1) Main purpose of friend in C++?<br>(2) Meaning of "protected"?<br>(3) What is function template instantiation?`, kw: ["access private members", "class + derived classes", "compiler creates function"], a: `(1) <b>Lets a non-member function or class access private (non-public) members.</b><br>(2) <b>Accessible within the class and its derived classes only.</b><br>(3) <b>The compiler creates a specific function from a template.</b>` },
    { id: "ex-18", type: "term", star: 3, exam: true, src: "2023", q: `(1) (a), also known as a function object, is an object that is able to be called as if it were a function.<br>(5) (e), defined in the C++ STL algorithms library, applies an operation sequentially to the elements of one or two ranges and stores the result in another range.`, kw: ["Functor", "transform"], a: `(a) <b>Functor</b> (e) <b>transform</b>` },
    { id: "ex-19", type: "cmp", star: 3, exam: true, src: "2023·2019·2017", q: `Relative advantage and disadvantage of array and STL vector (under 8 words + why).`, kw: ["array: less memory/faster", "array: fixed size", "vector: dynamic size", "vector: more memory"], a: `Array 장점: <b>Less memory, faster</b> — no overhead for managing storage.<br>Array 단점: <b>Fixed size</b> — cannot grow or shrink dynamically.<br>Vector 장점: <b>Dynamic size</b> — storage handled automatically by the container.<br>Vector 단점: <b>Consumes more memory</b> — extra capacity is allocated for growth.<br>공통점: contiguous storage, fast random access by index (2017)` },
    { id: "ex-20", type: "term", star: 3, exam: true, src: "2022", q: `(1) (a) is a base class member function that you can redefine in a derived class to achieve polymorphism or dynamic binding.<br>(3) (c) means determining the exact implementation of a request based on both the request (operation) name and the receiving object at (d) time. (c) allows us to (e) new classes to existing systems without (f) the existing code.`, kw: ["virtual function", "dynamic binding", "run", "add", "modifying"], a: `(a) <b>Virtual function</b> (c) <b>Dynamic binding</b> (d) <b>run</b> (e) <b>add</b> (f) <b>modifying</b>` },
    { id: "ex-21", type: "desc", star: 2, exam: true, src: "2019", q: `TRUE/FALSE (correct if false):<br>(1) A class with one pure virtual function and one non-virtual function is an abstract class.<br>(2) Pointers to a base class can be assigned the address of a derived class object.<br>(3) In STL, a map is a sequential container.<br>(4) vector size() returns the size of allocated memory in bytes.<br>(5) Compared to arrays, vectors consume more memory in exchange for growing dynamically.<br>(6) A derived class cannot have a method with the same name as a base class method.`, kw: ["T", "T", "F", "F", "T", "F"], a: `(1) <b>TRUE</b> (at least one pure virtual function)<br>(2) <b>TRUE</b> (principle of substitution)<br>(3) <b>FALSE</b> → map is an <b>associative</b> container<br>(4) <b>FALSE</b> → returns the <b>number of elements</b> (capacity() = allocated storage)<br>(5) <b>TRUE</b><br>(6) <b>FALSE</b> → it <b>can</b> (overriding / redefining)` },
    { id: "ex-22", type: "term", star: 2, exam: true, src: "2019", q: `Call-by-value vs call-by-reference table:<br>Safety: call-by-value is safe because (a).<br>Call-by-reference: the function can (b) the value of the argument variable. There is no (c) of the argument made, so it is fast for large objects.`, kw: ["works on a copy", "modify", "copy"], a: `(a) <b>the function works on a copy, so the original argument cannot be changed</b><br>(b) <b>modify (change)</b> (c) <b>copy</b>` },
    { id: "ex-23", type: "term", star: 2, exam: true, src: "2017·2016", q: `Older blanks:<br>(1) (a) function of a class has the right to access non-public members of the class.<br>(2) (j) member variables of a class are shared by all instances.<br>(3) (d) occurs when two or more methods in one class have the same name but different parameters. In contrast, (e) means two methods with the same name and same parameters, one in parent and one in child.<br>(4) Three basic components of STL are ( ), ( ), ( ).<br>(5) A pure virtual function is declared with ( ).`, kw: ["friend", "static", "overloading", "overriding", "containers/iterators/algorithms", "=0"], a: `(1) <b>friend</b> (2) <b>static</b> (3) <b>Overloading</b> / <b>Overriding</b> (4) <b>containers, iterators, algorithms</b> (5) <b>"= 0"</b>` },
    { id: "ex-24", type: "desc", star: 2, exam: true, src: "2016", q: `TRUE/FALSE + explain:<br>(1) Inheritance is useful for increasing execution speed of an OOP program.<br>(2) In STL, sort(p, q) sorts all elements between p and q including p and q.<br>(3) Dynamic binding: binding, the process of linking ( ) to ( ), occurs in ( ).`, kw: ["F: slower", "F: q excluded", "function call / function body / run time"], a: `(1) <b>FALSE</b> — inheritance costs execution speed (dynamic binding), program size, complexity.<br>(2) <b>FALSE</b> — sorts [p, q): <b>q is not included</b> (past-the-end). Average O(N log N).<br>(3) linking a <b>function call</b> to a <b>function body (code)</b>, occurs in <b>run time</b>.` }
  ]
});
