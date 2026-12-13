CHAPTERS.push({
  id: "c05",
  short: "05 상속·다형성",
  title: "OOP05 — Inheritance & Polymorphism (가장 중요: 매년 개념+출력추적)",
  readMin: 12,
  summary: `
<h3>★★ OOP 기본 철학 / 상속</h3>
<ul>
<li>OOP: organizing the system as the interaction of <b>loosely coupled</b> software components + classes in a <b>hierarchical structure</b> based on inheritance</li>
<li>Inheritance: child(subclass/derived) 인스턴스가 parent(superclass/base)의 data와 behavior 모두 접근</li>
<li><b>Extension</b>(자식 behavior가 더 큼) + <b>Contraction</b>(override로 특수화 → 더 좁음)</li>
<li>부모의 private 멤버도 자식 메모리에 <b>있지만 접근 불가</b></li>
</ul>

<h3><span class="s3">★★★</span> IS-A / HAS-A (2024·2025 빈칸)</h3>
<ul>
<li><b>IS-A</b> (public inheritance): Say "A is-a B". If it sounds right → <b>A can be made a subclass of B</b>. (A dog is-a mammal O / A car is-a engine X)</li>
<li><b>HAS-A</b>: <b>composition (membership)</b>, can be used with <b>private inheritance</b></li>
</ul>

<h3><span class="s3">★★★</span> private / protected / public (2022·2024·2025)</h3>
<table>
<tr><th>멤버</th><th>접근 범위</th></tr>
<tr><td>private</td><td><b>only within the class</b> (its member functions). 자식에 메모리는 있지만 접근 불가</td></tr>
<tr><td>protected</td><td><b>within the class or its child (derived) classes</b></td></tr>
<tr><td>public</td><td>anywhere</td></tr>
</table>
<p><b>protected = less encapsulation</b> → use protected only where it is really necessary (2022 빈칸)</p>
<table>
<tr><th>상속 방식</th><th>base public x</th><th>base protected y</th><th>base private z</th></tr>
<tr><td>public</td><td>public</td><td>protected</td><td>not accessible</td></tr>
<tr><td>protected</td><td>protected</td><td>protected</td><td>not accessible</td></tr>
<tr><td>private</td><td>private</td><td>private</td><td>not accessible</td></tr>
</table>
<p>대부분 public inheritance. private inheritance는 보통 "has-a"</p>

<h3>★★ 상속의 장점 / 비용</h3>
<ul>
<li><b>Reuse of code</b> (부모 메소드를 다시 안 짜고 사용) / <b>Reuse of concept</b> (재정의해도 개념 공유, 예: draw)</li>
<li>Benefits: software reuse, reliability, maintainability, less duplication, hierarchical organization, <b>consistency of interface</b>, rapid prototyping, <b>extensibility/polymorphism</b></li>
<li>Costs: <b>execution speed (dynamic binding)</b>, program size, complexity, deep hierarchy → readability↓, base 변경이 모든 derived에 영향, coupling↑ (2016 T/F: 상속이 실행속도를 높인다 → FALSE)</li>
</ul>

<h3><span class="s3">★★★</span> 생성자/소멸자 순서</h3>
<ul>
<li>derived 생성자는 자기 일 전에 <b>direct base 생성자</b>를 호출: explicitly(초기화 리스트 <code>D(...): B(x)</code>) 또는 implicitly(<b>base default constructor</b>)</li>
<li>순서: <b>Base → 멤버 객체 → Derived</b>, 소멸자는 <b>역순</b> (2022: 3 1 5 6 2 4)</li>
<li>Base에 default ctor 없는데 D() 초기화 리스트에서 B(int) 안 부르면 → <b>compile error</b> (슬라이드 17)</li>
</ul>

<h3><span class="s3">★★★</span> LSP · Dynamic Binding · virtual</h3>
<ul>
<li><b>Principle of Substitution (LSP)</b>: parent 타입 변수가 child 값을 가질 수 있음. base 포인터/참조를 쓰는 함수는 derived 객체를 모르고도 쓸 수 있어야 함</li>
<li><b>Dynamic binding</b>: determining the exact implementation of a request based on both the <b>request (operation) name</b> and the <b>receiving object</b> at <b>run-time</b> → allows us to <b>add new classes</b> to existing systems <b>without modifying</b> the existing code → <b>reusability/extensibility</b></li>
<li><b>Virtual function</b>: a base class member function that you can <b>redefine in a derived class</b> to achieve polymorphism / dynamic binding</li>
<li><b>without virtual → 포인터의 class type</b>을 따름 / <b>with virtual → 실제 가리키는 object</b>를 따름</li>
<li><b>virtual destructor</b>: <code>Base* p = new Derived; delete p;</code> 시 Derived 소멸자도 호출되게 하려면 base 소멸자를 virtual로</li>
</ul>

<h3><span class="s3">★★★</span> Abstract class (4년 연속)</h3>
<ul>
<li>contains <b>at least one pure virtual function</b> (declared with <b>"= 0"</b>): <code>virtual void f() = 0;</code></li>
<li><b>No objects</b> can be created, but <b>pointers and references</b> are still legal</li>
<li>can only be used as <b>a base class</b></li>
<li>every derived class must <b>implement the inherited pure virtual functions</b> if objects are to be created</li>
<li>Purpose: <b>uniform interface</b> for different derived classes, <b>interface reuse</b>, <b>delegates implementation responsibility to the derived class</b></li>
</ul>

<h3><span class="s3">★★★</span> Polymorphism (many forms)</h3>
<table>
<tr><th>형태</th><th>설명</th></tr>
<tr><td><b>Overloading</b></td><td>한 함수 이름, 여러 구현. <b>type signature로 compile time</b>에 구분 (function/operator overloading, default parameter, namespace)</td></tr>
<tr><td><b>Overriding</b></td><td>parent/child에서 <b>same name + same signature</b>, child가 재정의. <b>run-time</b>에 결정</td></tr>
<tr><td><b>Polymorphic variable</b></td><td>선언 타입과 다른 타입 값을 가짐 (예: <code>Account* p = new CreditAccount;</code>, <b>this</b>)</td></tr>
<tr><td><b>Generics (templates)</b></td><td>타입을 parameter로 → 6강</td></tr>
</table>
<ul>
<li>Overriding 방식: <b>Replacement</b>(부모 코드 완전 대체) vs <b>Refinement</b>(부모 코드 실행 + 자식 코드 추가, 예: constructor). <code>Parent::example(12);</code>로 refinement 흉내</li>
<li>Operator function: <b>member</b> (this로 왼쪽 피연산자, leftmost 객체는 같은 클래스) vs <b>non-member</b> (두 피연산자 모두 parameter, 다른 클래스 가능, private 접근엔 <b>friend</b> 필요)</li>
</ul>`,
  cards: [
    { id: "c05-1", type: "term", star: 3, exam: true, src: "2025·2024", q: `______ relationship: Say "A ___ B". If it sounds right to your ear, then class A can be made as ______ of class B.`, kw: ["IS-A", "a subclass"], a: `<b>IS-A</b> / <b>a subclass</b> (derived/child class)<br>A dog is-a mammal (O), A car is-a engine (X)` },
    { id: "c05-2", type: "cmp", star: 2, q: `IS-A vs HAS-A relationship?`, kw: ["IS-A: public inheritance", "HAS-A: composition (membership)", "private inheritance"], a: `<b>IS-A</b>: general/specialized → <b>public inheritance</b>.<br><b>HAS-A</b>: <b>composition (membership)</b>; can be implemented with <b>private inheritance</b>.<br>예: Car has-a Engine` },
    { id: "c05-3", type: "cmp", star: 3, exam: true, src: "2025·2024·2022", q: `Difference between private and protected members?`, kw: ["private: only within the class", "protected: class + derived classes"], a: `<b>private</b>: accessible <b>only within the class itself</b> (its member functions). Memory exists in the child but is not accessible.<br><b>protected</b>: accessible <b>within the class and its derived (child) classes</b>.` },
    { id: "c05-4", type: "term", star: 3, exam: true, src: "2022", q: `Using "protected" instead of "private" means we have less ______. Therefore, use protected only where it is really necessary.`, kw: ["encapsulation"], a: `<b>encapsulation</b> (캡슐화)` },
    { id: "c05-5", type: "desc", star: 2, q: `class D : protected Base — what are Base's public x, protected y, private z in D? What about private inheritance?`, kw: ["protected: x,y protected", "private: x,y private", "z not accessible"], a: `protected inheritance: x → <b>protected</b>, y → <b>protected</b>, z → <b>not accessible</b><br>private inheritance: x, y → <b>private</b>, z → not accessible<br>public inheritance: x public, y protected, z not accessible` },
    { id: "c05-6", type: "term", star: 2, q: `What is the most basic philosophy of OOP?`, kw: ["loosely coupled software components", "hierarchical structure by inheritance"], a: `Organizing the system as the interaction of <b>loosely coupled software components</b>, and organizing the classes into a <b>hierarchical structure based on inheritance</b>.` },
    { id: "c05-7", type: "cmp", star: 2, q: `Inheritance is both Extension and Contraction. Explain.`, kw: ["Extension: child behavior larger", "Contraction: override to specialize"], a: `<b>Extension</b>: the child's behavior is larger than the parent's (adds).<br><b>Contraction</b>: the child can override behavior to fit a specialized (restricted) situation (smaller).<br>둘의 상호작용 = general tool을 특정 프로젝트로 specialize` },
    { id: "c05-8", type: "cmp", star: 2, q: `Reuse of code vs reuse of concept (inheritance)?`, kw: ["code: parent methods used without rewriting", "concept: redefined, concept shared"], a: `<b>Reuse of code</b>: methods defined in the parent are available to the child without rewriting.<br><b>Reuse of concept</b>: methods are redefined/overridden in the child; no code is shared, but the <b>concept</b> is shared (e.g. draw).` },
    { id: "c05-9", type: "desc", star: 2, exam: true, src: "2016", q: `T/F: "Inheritance is useful for increasing the execution speed of an OOP program." List costs of inheritance.`, kw: ["FALSE", "execution speed (dynamic binding)", "program size", "complexity"], a: `<b>FALSE</b>. Costs: <b>execution speed (dynamic binding)</b>, increased program size, program complexity, deep hierarchies reduce readability, base changes affect all derived classes, increased coupling.` },
    { id: "c05-10", type: "desc", star: 2, q: `Benefits of inheritance? (list 4+)`, kw: ["software reuse", "reliability / maintainability", "consistency of interface", "extensibility / polymorphism"], a: `Software reuse (code sharing), improved reliability, improved maintainability, reduced code duplication, hierarchical organization, <b>consistency of interface</b> (abstract class), rapid prototyping, <b>extensibility/polymorphism</b> (new functionality plugged in without changing existing classes).` },
    { id: "c05-11", type: "code", star: 3, exam: true, src: "2022", q: `Output? (Address prints 1/2, Person 3/4, Student 5/6 in ctor/dtor)<pre>class Address { ctor "1", dtor "2" };
class Person  { ctor "3", dtor "4" };
class Student : public Person {
  Address address;
  ctor "5", dtor "6"
};
int main() { Student x; }</pre>`, kw: ["3 1 5 6 2 4"], a: `<b>3 1 5 6 2 4</b><br>Base(Person) → member(Address) → Student 생성, 소멸은 역순` },
    { id: "c05-12", type: "desc", star: 2, q: `How does a derived class constructor call the base constructor? Why does this fail to compile?<pre>class B { public: B(int x_val): x(x_val) {} ... };
class D : public B { public: D() {} ... };</pre>`, kw: ["explicitly via initializer", "implicitly base default ctor", "B has no default ctor"], a: `The derived ctor invokes its direct base ctor <b>explicitly</b> (base-class member initializer, <code>D(): B(10) {}</code>) or <b>implicitly</b> (base's <b>default constructor</b>).<br>Error: D() implicitly calls B(), but <b>B has no default constructor</b> (only B(int)).` },
    { id: "c05-13", type: "term", star: 2, q: `What is the Principle of Substitution (Liskov Substitution Principle)?`, kw: ["parent-type variable can hold child value", "base pointer/reference works with derived objects"], a: `A variable declared as the <b>parent type</b> can hold a value of a <b>child type</b>. Functions using pointers/references to base classes must be able to use derived objects <b>without knowing it</b>. (dynamic binding + virtual function)<br>2019 T/F: base 포인터에 derived 객체 주소 대입 가능 → TRUE` },
    { id: "c05-14", type: "term", star: 3, exam: true, src: "2022·2023·2025", q: `Define dynamic binding. What does it allow, and what is its main advantage?`, kw: ["request name + receiving object", "run-time", "add new classes without modifying existing code", "reusability"], a: `Determining the exact implementation of a request based on both the <b>request (operation) name</b> and the <b>receiving object</b> at <b>run-time</b>.<br>It allows us to <b>add new classes</b> to existing systems <b>without modifying</b> the existing code → improved <b>reusability (extensibility)</b>.` },
    { id: "c05-15", type: "term", star: 3, exam: true, src: "2022", q: `______ is a base class member function that you can redefine in a derived class to achieve polymorphism or dynamic binding.`, kw: ["virtual function"], a: `<b>Virtual function</b>` },
    { id: "c05-16", type: "cmp", star: 3, q: `Member function call through a base pointer: without virtual vs with virtual?`, kw: ["without: class type of the pointer", "with: actual object pointed to"], a: `<b>Without virtual</b>: depends on the <b>class type of the pointer</b> (declared type).<br><b>With virtual</b>: depends on the <b>actual object</b> it points to.<br>Animal 예제: virtual 없으면 4번 다 "generic Animal"` },
    { id: "c05-17", type: "desc", star: 3, q: `Rule for tracing p-&gt;f() / r.f() / obj.f() in inheritance output problems?`, kw: ["object call: its own type", "check virtual in declared type", "virtual inherited", "pass-by-value copies"], a: `<b>obj.f()</b> → the object's own class.<br><b>p-&gt;f() / ref.f()</b> → look at the <b>declared (pointer) type's class</b>: non-virtual → that class's f; virtual → the actual object's f.<br>Virtual in a parent stays virtual in children (keyword not needed).<br><b>f(B obj)</b> (by value) → works on a copy: side effects are lost.` },
    { id: "c05-18", type: "code", star: 3, exam: true, src: "2023", q: `Output?<pre>class B { int z; public: B(){z=-9;} B(int v):z(v){}
  virtual int get_val(){ return z-2; }
  int gv2(){ return z-4; } };
class D1 : public B { int x; public: D1(){x=3;} D1(int v):x(v){}
  virtual int get_val(){ return x; }
  int gv2(){ return x+8; } };
class D2 : public B { int y; public: D2(){y=6;} D2(int v):y(v){}
  int get_val(){ return y; }
  virtual int gv2(){ return y*y; } };
B Zero(1); D1 Two; D2 Three; B* arr[3]={&amp;Zero,&amp;Two,&amp;Three};
B* d1ptr = new D1(7); D2* d2ptr = new D2;
0: arr[0]-&gt;get_val()   1: arr[0]-&gt;gv2()
2: Two.get_val()        3: Two.gv2()
4: arr[1]-&gt;get_val()   5: arr[1]-&gt;gv2()
6: d2ptr-&gt;gv2()        7: d2ptr-&gt;get_val()
8: arr[2]-&gt;get_val()   9: d1ptr-&gt;get_val()</pre>`, kw: ["-1 -3 3 11 3 -13 36 6 6 7"], a: `0: <b>-1</b> 1: <b>-3</b> 2: <b>3</b> 3: <b>11</b> 4: <b>3</b> 5: <b>-13</b> 6: <b>36</b> 7: <b>6</b> 8: <b>6</b> 9: <b>7</b><br>5: B*에서 gv2는 non-virtual → B::gv2, Two의 z=-9(default ctor) → -13<br>6: D2*에서 gv2는 D2에서 virtual → D2::gv2 = 36<br>9: d1ptr은 B* → get_val virtual → D1(7) → 7` },
    { id: "c05-19", type: "code", star: 3, exam: true, src: "2025", q: `Output? (26점 문제)<pre>class A { int v; public:
  A(){ v=-8; cout&lt;&lt;"A(): v="&lt;&lt;v&lt;&lt;endl; }
  A(int x):v(x){ cout&lt;&lt;"v="&lt;&lt;v&lt;&lt;endl; v++; }
  virtual int gv1(){ v--; return v-1; }
  int gv2(){ v--; return v-2; } };
class B : public A { int w; public:
  B(){ w=5; cout&lt;&lt;"B(): w="&lt;&lt;w&lt;&lt;endl; w++; }
  B(int x): w(x){ cout&lt;&lt;"w="&lt;&lt;w&lt;&lt;endl; w--; }
  virtual int gv1(){ w++; return w; }
  int gv2(){ w++; return w+1; } };
class C : public A { int z; public:
  C(){ z=6; cout&lt;&lt;"C(): z="&lt;&lt;z&lt;&lt;endl; }
  C(int x): A(x), z(x){ cout&lt;&lt;"z="&lt;&lt;z&lt;&lt;endl; }
  int gv1(){ z--; return z; }
  virtual int gv2(){ z--; return z*z; } };
void f(A* f){ cout&lt;&lt;"5: "&lt;&lt;f-&gt;gv1(); cout&lt;&lt;" "&lt;&lt;f-&gt;gv2()&lt;&lt;endl; }
void g(A&amp; f){ cout&lt;&lt;"6: "&lt;&lt;f.gv1(); cout&lt;&lt;" "&lt;&lt;f.gv2()&lt;&lt;endl; }
void h(B f){ cout&lt;&lt;"7: "&lt;&lt;f.gv1(); cout&lt;&lt;" "&lt;&lt;f.gv2()&lt;&lt;endl; }
int main(){
  A* arr[4]; arr[0]=new A(1); arr[1]=new B(3); arr[2]=new C(5);
  for(int i=0;i&lt;3;i++){ cout&lt;&lt;i&lt;&lt;": "&lt;&lt;arr[i]-&gt;gv1(); cout&lt;&lt;" "&lt;&lt;arr[i]-&gt;gv2()&lt;&lt;endl; }
  A obja(7); B objb(9); cout&lt;&lt;"####"&lt;&lt;endl;
  f(&amp;obja); f(&amp;objb); cout&lt;&lt;"****"&lt;&lt;endl;
  g(obja); g(objb); cout&lt;&lt;"%%%%"&lt;&lt;endl;
  h(objb); g(objb); }</pre>`, kw: ["B(3): A() first", "A* gv2 = A::gv2", "h: copy, B::gv2"], a: `<pre>v=1
A(): v=-8
w=3
v=5
z=5
0: 0 -2
1: 3 -11
2: 4 3
v=7
A(): v=-8
w=9
####
5: 6 4
5: 9 -11
****
6: 4 2
6: 10 -12
%%%%
7: 11 13
6: 11 -13</pre>포인트: B(int)는 A() default 먼저 / A*·A&amp;로 gv2 호출 → A에서 non-virtual → <b>A::gv2</b> (A 부분의 v 변경) / C::gv1은 virtual 상속 / h(B f)는 <b>복사본의 B::gv2</b>(객체 직접 호출) → 원본 objb는 안 바뀜 (w=10 → g에서 11)` },
    { id: "c05-20", type: "desc", star: 2, q: `Why is a virtual destructor needed?<pre>Base* Var = new Derived();
delete Var;</pre>`, kw: ["without virtual only ~Base called", "virtual → ~Derived then ~Base"], a: `Without a virtual destructor, deleting through a Base pointer calls <b>only ~Base</b> (Derived part not destroyed → leak). With <b>virtual ~Base()</b>, <b>~Derived then ~Base</b> are called.` },
    { id: "c05-21", type: "term", star: 3, exam: true, src: "2025·2024·2023·2022", q: `Properties of an abstract class: contains at least one (a). No (b) can be created, but (c) and (d) are legal. Can only be used as (e). Main purpose: delegate (f) responsibility to the derived class.`, kw: ["pure virtual function", "objects", "pointers", "references", "a base class", "implementation"], a: `(a) <b>pure virtual function</b> (b) <b>objects</b> (instances) (c) <b>pointers</b> (d) <b>references</b> (e) <b>a base class</b> (f) <b>implementation</b>` },
    { id: "c05-22", type: "term", star: 3, exam: true, src: "2016", q: `How is a pure virtual function declared? Write an example.`, kw: ["= 0", "virtual void f() = 0;"], a: `Declared with <b>"= 0"</b>: <code>virtual void f() = 0;</code><br>Provides interface without implementation; always implemented in a derived class.` },
    { id: "c05-23", type: "desc", star: 3, q: `Purposes of an abstract class? (3)`, kw: ["uniform interface", "interface reuse", "delegate implementation responsibility"], a: `1. Provides a <b>uniform interface</b> to deal with different derived classes.<br>2. <b>Interface reuse</b>.<br>3. <b>Delegates implementation responsibility</b> to the derived class.` },
    { id: "c05-24", type: "desc", star: 2, exam: true, src: "2019", q: `T/F: (1) A class with one pure virtual function and one non-virtual function is an abstract class. (2) Every derived class of an abstract class must implement the inherited pure virtual functions if objects are to be created. (3) <code>Vehicle v;</code> (Vehicle is abstract) compiles.`, kw: ["TRUE", "TRUE", "FALSE: compile error"], a: `(1) <b>TRUE</b> (at least one pure virtual)<br>(2) <b>TRUE</b><br>(3) <b>FALSE</b> → compile error (cannot create objects of an abstract class; <code>Vehicle&amp; v</code> / <code>Vehicle*</code> is OK)` },
    { id: "c05-25", type: "term", star: 3, q: `What is polymorphism? Name its four forms.`, kw: ["one name, many meanings", "overloading", "overriding", "polymorphic variable", "generics (templates)"], a: `Many (poly) + forms (morph): <b>one name may have many different meanings</b>.<br>4 forms: <b>Overloading, Overriding, Polymorphic variable, Generics (templates)</b>` },
    { id: "c05-26", type: "cmp", star: 3, exam: true, src: "2017·2019", q: `Overloading vs Overriding?`, kw: ["Overloading: same name, different parameters, compile time", "Overriding: parent/child, same signature, run-time"], a: `<b>Overloading</b>: same name, <b>different parameters (signature)</b>, usually in one class/scope; resolved at <b>compile time</b>.<br><b>Overriding</b>: child <b>redefines</b> a parent method with the <b>same name and same signature</b>; only in parent/child; resolved at <b>run-time</b>.<br>2019 T/F "derived cannot have same-name method" → FALSE` },
    { id: "c05-27", type: "cmp", star: 2, q: `Two means of overriding: Replacement vs Refinement?`, kw: ["Replacement: totally replaces parent code", "Refinement: parent code + child code (constructor)"], a: `<b>Replacement</b>: the child code totally replaces the parent code.<br><b>Refinement</b>: executes the parent code and adds the child code (e.g. <b>constructor</b>). Simulate: call <code>Parent::example(12);</code> inside Child::example.` },
    { id: "c05-28", type: "term", star: 2, q: `What is a polymorphic variable? Give the most common example.`, kw: ["can reference more than one type of object", "this"], a: `A variable that <b>can reference more than one type of object</b> (declared as one type, holds another). e.g. <code>Account* p = new CreditAccount;</code><br>When overridden, executed code is determined by its <b>current value</b>, not declared type. Common example: <b>this</b> (receiver variable).` },
    { id: "c05-29", type: "cmp", star: 2, q: `Operator functions as class members vs non-member functions?`, kw: ["member: this = left operand, same class", "non-member: both operands as parameters, friend"], a: `<b>Member</b>: uses <b>this</b> to get the left operand implicitly; leftmost object must be of the same class.<br><b>Non-member</b>: needs parameters for <b>both operands</b>; left can be a different class; must be a <b>friend</b> to access private/protected data.` },
    { id: "c05-30", type: "term", star: 1, q: `What kinds of overloading exist? (slide list)`, kw: ["scope (namespace)", "function overloading", "default parameter", "operator overloading"], a: `Overloading based on <b>scope (namespace)</b>, <b>function overloading</b>, <b>default (optional) parameter</b>, <b>operator overloading</b>.` }
  ]
});
