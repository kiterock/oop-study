CHAPTERS.push({
  id: "c072",
  short: "07-2 Iterator",
  title: "OOP07-2 — STL Iterators (장점 빈칸이 매년)",
  readMin: 4,
  summary: `
<h3><span class="s3">★★★</span> Iterator 정의 / 동작</h3>
<ul>
<li>Represents a certain <b>position</b> in a container (like a pointer). Iterators are a <b>generalization of pointers</b></li>
<li>컨테이너 종류마다 iterator type 존재: <code>list&lt;int&gt;::iterator p;</code> <code>vector&lt;double&gt;::iterator it;</code> (2023 빈칸)</li>
<li>pair of iterators → subsequence 표시</li>
<li>연산: <code>*p, p-&gt;</code> 접근 / <code>++p, --p</code> 이동 / <code>==, !=</code> 비교 / <code>=</code> 대입</li>
<li><b>begin()</b> = 첫 원소, <b>end()</b> = 마지막 원소 <b>다음 위치</b> ("<b>past-the-end iterator</b>")</li>
<li>forward/backward 순차 iterator, random access iterator가 있음</li>
</ul>

<h3><span class="s3">★★★</span> Why are iterators so great? (2022·2024·2025 빈칸)</h3>
<ul>
<li>Iterators provide a <b>common interface to step through the elements of any arbitrary type STL containers</b> (2022)</li>
<li>They allow us to <b>separate algorithms from containers</b> (2025: g=algorithms, h=containers)</li>
<li>They make STL algorithm functions <b>independent</b> of the type of container used → reduces library complexity (2024)</li>
<li>Find() 함수는 컨테이너 구현을 전혀 모름 → iterator만 제공하면 <b>어떤 컨테이너에도 사용 (reusability)</b></li>
</ul>
<pre>template &lt;class IteratorT, class T&gt;
IteratorT Find(IteratorT begin, IteratorT end, const T&amp; value) {
  for ( ; begin != end; begin++)
    if (*begin == value) break;
  return begin;   // 못 찾으면 end
}</pre>
<p>int* 포인터(배열)도 iterator처럼 Find에 사용 가능. display(start, end)도 template으로 만들면 → 나만의 generic algorithm</p>

<h3>★★ 2023 코드 빈칸 (vector + iterator)</h3>
<pre>double sum_and_modify(vector&lt;double&gt;&amp; a) {
  double s = 0;
  for (int i = 0; i &lt; a.size(); i++) { s += a[i]; a[i] = -1.5; }
  return s;
}
cout &lt;&lt; "Average = " &lt;&lt; sum_and_modify(a) / a.size() &lt;&lt; endl;
vector&lt;double&gt;::iterator it;</pre>
<p>원본을 바꿔야 하므로 <b>vector&lt;double&gt;&amp;</b> (참조) 필수</p>`,
  cards: [
    { id: "c072-1", type: "term", star: 3, q: `What is an iterator?`, kw: ["represents a position in a container", "generalization of pointers"], a: `An object that <b>represents a certain position in a container</b>, like a pointer. Iterators are a <b>generalization of pointers</b> (*, ++, --, ==, !=).` },
    { id: "c072-2", type: "term", star: 3, exam: true, src: "2025", q: `In C++ STL, one of the main advantages of iterators is to separate (g) from (h).`, kw: ["algorithms", "containers"], a: `(g) <b>algorithms</b> (h) <b>containers</b>` },
    { id: "c072-3", type: "term", star: 3, exam: true, src: "2024", q: `One of the main advantages of STL iterators is that they make the STL algorithm functions ______ of the type of container used.`, kw: ["independent"], a: `<b>independent</b> → significantly reduces the complexity of the library` },
    { id: "c072-4", type: "term", star: 3, exam: true, src: "2022", q: `______ provide a common interface to step through the elements of any arbitrary type STL containers.`, kw: ["Iterators"], a: `<b>Iterators</b>` },
    { id: "c072-5", type: "desc", star: 2, q: `What do begin() and end() point to? What is a "past-the-end iterator"?`, kw: ["begin: first element", "end: position behind the last element"], a: `<b>begin()</b>: the first element.<br><b>end()</b>: the position <b>behind (after) the last element</b> = past-the-end iterator. So loops use <code>p != end</code>, and "not found" returns end().` },
    { id: "c072-6", type: "desc", star: 2, q: `Why is the Find() template (with iterators) highly reusable?`, kw: ["no information about container implementation", "works for any container with a suitable iterator"], a: `Find() contains <b>no information about the container's implementation</b> or how to move the iterator; it can be used for <b>any container that provides a suitable iterator</b> (even raw int* arrays).` },
    { id: "c072-7", type: "desc", star: 2, q: `What operations can an iterator p use?`, kw: ["*p, p->", "++p, --p", "==, !=", "="], a: `Access: <b>*p, p-&gt;</b> / Move: <b>++p, --p</b> / Compare: <b>==, !=</b> / Assign: <b>=</b>` },
    { id: "c072-8", type: "code", star: 3, exam: true, src: "2023", q: `Fill in: (a) signature of sum_and_modify (sums the vector and sets each element to -1.5) (c) average expression (d) declaration of iterator it.<pre>double sum_and_modify(  (a)  ) { (b) }
cout &lt;&lt; "Average = " &lt;&lt;  (c)  &lt;&lt; endl;
  (d)  it;
for (it=a.begin(); it!=a.end(); it++) cout &lt;&lt; *it &lt;&lt; " ";</pre>`, kw: ["vector&lt;double&gt;& a", "sum_and_modify(a) / a.size()", "vector&lt;double&gt;::iterator"], a: `(a) <code>vector&lt;double&gt;&amp; a</code> (원본 수정 → 참조)<br>(b) <code>double s=0; for(int i=0;i&lt;a.size();i++){ s+=a[i]; a[i]=-1.5; } return s;</code><br>(c) <code>sum_and_modify(a) / a.size()</code><br>(d) <code>vector&lt;double&gt;::iterator</code>` }
  ]
});
