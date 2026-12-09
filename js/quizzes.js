/* PyHero — Quiz Bank (6 phase quizzes) */
var QUIZZES = [
  {
    course: 'python', id: 'q1', phase: 'Phase 1 · Foundations', title: 'Basics Quiz — Variables, Data Types & Input/Output',
    desc: 'Day 1 ke muhavare ko ek baar phir se yaad karo!',
    questions: [
      { q: 'Python ka print() function kya karti hai?', options: ['Computer ko sasta wala machine banata hai', 'Screen par output dikhate hain', 'Data ko backup karta hai'], a: 1, explain: 'print() input leke screen par result display karta hai.' },
      { q: 'input() se jo value user se aati hai, uska type kya hota hai?', options: ['int', 'str', 'float'], a: 1, explain: 'input() hamesha string (str) return karta hai — isliye numbers ko int()/float() mein convert karna padta hai.' },
      { q: 'Agar humein "10" + "20" print karein, toh kya hoga?', options: ['30', '"1020"', 'Error'], a: 1, explain: 'Teen strings hain isliye + unko jodta hai (concatenate) — result "1020" hota hai.' },
      { q: 'Variable ka naam number se shuru nahi hona chahiye?', options: ['Haan', 'Nahi', 'Kabhi'], a: 1, explain: 'Variable letter ya underscore se shuru hona chahiye. 2name = "Rahul" galat hai.' },
      { q: 'Comment (hash #) kya hai?', options: ['Python kya karega', 'Python isko ignore karega', 'Variable banayega'], a: 1, explain: '# se shuru hui line Python interpreter isko ignore karta hai.' },
    ],
  },
  {
    course: 'python', id: 'q2', phase: 'Phase 1 · Foundations', title: 'Control Flow Quiz — Loops & Patterns',
    desc: 'Loops aur patterns ka basic check.',
    questions: [
      { q: 'for loop kab use hota hai?', options: ['Jab number of iterations fixed ho', 'Jab hum jaante hain kitne baar chahiye', 'Kabhi bhi'], a: 0, explain: 'for loop known/estimated iteration count ke liye hota hai.' },
      { q: 'break keyword kya karta hai?', options: ['Loop restart hota hai', 'Loop se exit hota hai', 'Loop ko slow karta hai'], a: 1, explain: 'break loop ko turant chhod deta hai.' },
      { q: 'continue kya karta hai?', options: ['Loop khatam', 'Current iteration skip', 'Exception throw'], a: 1, explain: 'continue current iteration ko skip karke next iteration par jaata hai.' },
      { q: 'range(3) print karega?', options: ['0 1 2', '1 2 3', '0 1'], a: 0, explain: 'range(3) → 0, 1, 2.' },
      { q: 'x = 10; x > 5 → output?', options: ['True', 'False', 'Error'], a: 0, explain: '10 > 5 hai toh output True hota hai.' },
    ],
  },
  {
    course: 'python', id: 'q3', phase: 'Phase 2 · Functions & Data', title: 'Functions & Data Structures Quiz',
    desc: 'Functions, lists, dicts ka quick check.',
    questions: [
      { q: 'def se function banaya jata hai?', options: ['Haan', 'Nahi', 'Sirf class'], a: 0, explain: 'def naam(params): — ek function define hota hai.' },
      { q: 'List vs Tuple? List mutable hota hai, Tuple immutable?', options: ['List mutable, Tuple immutable', 'Dono mutable', 'Dono immutable'], a: 0, explain: 'List ki value change ho sakti hai; tuple ki nahi.' },
      { q: 'len() kya kar raha hai?', options: ['List length', 'String length', 'Number of items'], a: 0, explain: 'len() collection ki length deta hai (list/string/dict).' },
      { q: 'Dictionary me values() kya deta hai?', options: ['Keys', 'Values', 'Length'], a: 1, explain: 'values() sirf values return karta hai (values only).' },
      { q: 'Function mein return aur print? Inka fark?', options: ['Wohi', 'Return value deta hai, print sirf dikhta hai', 'Dono same'], a: 1, explain: 'return value bhejta hai; print sirf display karta hai.' },
    ],
  },
  {
    course: 'python', id: 'q4', phase: 'Phase 4 · OOP', title: 'OOP Quiz — Classes, Inheritance & Polymorphism',
    desc: 'Object oriented programming ke mum fundamentals.',
    questions: [
      { q: 'Class vs Object? Inka difference?', options: ['Wohi', 'Class blueprint, Object instance', 'Object blueprint, Class instance'], a: 1, explain: 'Class blueprint (plan) hai; object usse instance (real) banata hai.' },
      { q: 'self kya hai?', options: ['Class name', 'Instance reference', 'Static value'], a: 1, explain: 'self current object ka reference hota hai.' },
      { q: 'Inheritance ka use?', options: ['Naya language', 'Parent class se child reuse', 'Memory badalna'], a: 1, explain: 'Inheritance se child parent ki methods/attributes reuse karta hai.' },
      { q: 'super() kya karta hai?', options: ['Parent method call', 'Child method delete', 'Object banao'], a: 0, explain: 'super() parent class ka method invoke karta hai (constructor se).' },
      { q: 'Polymorphism matlab?', options: ['Ek hi naam different behaviour', 'Classes ek hi hote hain', 'Objects ek hi hote hain'], a: 0, explain: 'Same interface, different implementation — e.g. area() shapes mein alag.' },
    ],
  },
  {
    course: 'python', id: 'q5', phase: 'Phase 6 · Data Science', title: 'Data Science & Libraries Quiz',
    desc: 'NumPy, Pandas, Matplotlib ke baare mein quick check.',
    questions: [
      { q: 'NumPy kya hai?', options: ['Plotting library', 'Array mathematics library', 'Web framework'], a: 1, explain: 'NumPy fast arrays/broadcasting deta hai.' },
      { q: 'Pandas kya deta hai?', options: ['Charts', 'DataFrame (tabular data)', 'APIs'], a: 1, explain: 'Pandas DataFrame se data organize/manipulate karta hai.' },
      { q: 'Matplotlib kya hai?', options: ['Data storage', 'Visualization/plots', 'Database'], a: 1, explain: 'Matplotlib charts banata hai.' },
      { q: 'Flask kya hai?', options: ['ML library', 'Web framework', 'Testing lib'], a: 1, explain: 'Flask web apps banane ke liye use hota hai.' },
      { q: 'Requests library kya?', options: ['Chart', 'HTTP/API calls karni hai', 'DataFrame'], a: 1, explain: 'Requests se web se data lena/mani karna aasan banata hai.' },
    ],
  },
  {
    course: 'python', id: 'q6', phase: 'Phase 5 · Advanced + Real World', title: 'Advanced & Real World Quiz',
    desc: 'Decorators, Exceptions, Regex aur modern tools.',
    questions: [
      { q: 'Decorator ka use?', options: ['Code slow', 'Function behavior modify karna', 'Data save'], a: 1, explain: 'Decorator function ko modify/extend karta hai — @ syntax.' },
      { q: 'try/except isliye use hota hai?', options: ['Loop', 'Errors handle karna', 'Data sort'], a: 1, explain: 'Exceptions gracefully handle karna — crash se bachao.' },
      { q: 'Regex ka use?', options: ['Plot', 'Pattern search in text', 'DB'], a: 1, explain: 're module patterns use karta hai (emails, phones, passwords).' },
      { q: 'Generator ka use?', options: ['Speed', 'Lazy evaluation (memory)', 'Color'], a: 1, explain: 'Generators yield items one by one — memory efficient.' },
      { q: 'GIL matlab?', options: ['Global Interpreter Lock', 'General Idea Logic', 'Graph Interface Line'], a: 0, explain: 'GIL Python interpreter ka lock hai — threading me CPU parallel limited.' },
    ],
  },
];
