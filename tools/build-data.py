#!/usr/bin/env python3
"""PyHero data builder — generates js/data.js from lesson files + curriculum.

Re-run anytime: python3 tools/build-data.py
- Reads existing lesson HTML files to extract h1 titles
- Merges with curriculum metadata below
- Writes js/data.js (var COURSES = {...}) and js/search-index.js
"""
import json, os, re, html as H

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

COURSES = {
    "python": {
        "label": "Python", "icon": "🐍", "total": 90,
        "tagline": "Zero se Hero tak — ab Advanced aur DSA tak",
        "color": "#3b5bdb",
        "desc": "Complete Python course — basics, OOP, advanced, data science, DSA aur capstone projects.",
    },
    "webdev": {
        "label": "Web Dev", "icon": "🌐", "total": 30,
        "tagline": "HTML, CSS, JavaScript — website banane ka complete skill",
        "color": "#0e7c66",
        "desc": "Frontend development — HTML, CSS, JavaScript, APIs, projects aur deployment.",
    },
    "java": {
        "label": "Java", "icon": "☕", "total": 30,
        "tagline": "OOP, Collections, Spring Boot — placement-ready Java",
        "color": "#b45309",
        "desc": "Core se advanced Java — OOP, collections, JDBC, Spring Boot aur projects.",
    },
    "cpp": {
        "label": "C++", "icon": "⚡", "total": 30,
        "tagline": "DSA aur competitive programming ki foundation",
        "color": "#6d28d9",
        "desc": "C++ fundamentals, OOP, STL, memory management aur DSA foundations.",
    },
    "sql": {
        "label": "SQL", "icon": "🗄️", "total": 20,
        "tagline": "Data ka language — queries se analytics tak",
        "color": "#0f6a8a",
        "desc": "MySQL, joins, window functions, database design aur analytics project.",
    },
}

# (phase_name, tag, [(day_title, desc), ...]) — day numbers derive from position + start
CURRICULUM = {
    "python": [
        ("PHASE 1 — FOUNDATIONS", "Day 1–8 • Core basics mazboot karna", [
            ("Python Introduction, Variables, Data Types, Input/Output", "Programming kya hai, print(), variables, type conversion, operators."),
            ("Conditional Statements (if, elif, else, match-case)", "Decision making in Python."),
            ("Loops (for, while, break, continue)", "Repetition aur iteration."),
            ("Nested Loops + Pattern Programming", "Star/number patterns, loop logic building."),
            ("Strings + String Methods", "Indexing, slicing, 20+ string methods."),
            ("String Formatting (f-strings) + Slicing Mastery", "Professional output formatting."),
            ("Lists + List Methods", "append, insert, remove, sort, slicing."),
            ("Tuples, Sets aur Dictionaries", "Immutable sequences, unique items, key-value pairs."),
        ]),
        ("PHASE 2 — FUNCTIONS & CLEAN CODE", "Day 9–13 • Code reuse aur Pythonic style", [
            ("Functions — def, Parameters, Return Values", "Reusable code blocks."),
            ("Function Arguments — Default, *args, **kwargs", "Flexible function signatures."),
            ("Scope — Local, Global, nonlocal aur LEGB", "Variable visibility rules."),
            ("Modules aur Packages — import System", "Code organization."),
            ("List/Dict Comprehensions + Pythonic One-liners", "Elegant data transformation."),
        ]),
        ("PHASE 3 — ERRORS, FILES & MODULES", "Day 14–17 • Real programs likhna", [
            ("Errors aur Exception Handling — try/except/finally", "Robust code likhna."),
            ("File Handling — Read, Write, CSV", "Persistent data."),
            ("OS, pathlib aur Working with Filesystem", "Files aur folders automate karna."),
            ("Standard Library Tour — datetime, random, math, os", "Batteries included."),
        ]),
        ("PHASE 4 — OBJECT ORIENTED PROGRAMMING", "Day 18–24 • OOP complete + mini project", [
            ("Classes aur Objects — OOP Introduction", "Blueprint aur instances."),
            ("Attributes, Methods aur self", "Object state aur behavior."),
            ("Constructors (__init__) aur Object Lifecycle", "Initialization patterns."),
            ("Inheritance — Code Reuse Hierarchy", "Parent-child classes."),
            ("Polymorphism aur Method Overriding", "Same interface, different behavior."),
            ("Encapsulation aur Private Attributes", "Data protection."),
            ("OOP Mini Project — Library Management System", "Sab concepts ek saath."),
        ]),
        ("PHASE 5 — ADVANCED PYTHON", "Day 25–30 • Pro-level concepts", [
            ("Iterators aur Iteration Protocol", "for loop ke andar kya hota hai."),
            ("Generators aur yield — Memory Efficient Iteration", "Lazy evaluation."),
            ("Regular Expressions (re module)", "Pattern matching power."),
            ("Decorators Introduction", "Function wrapping."),
            ("Context Managers aur with Statement", "Resource management."),
            ("Type Hints aur Static Typing Basics", "Professional code annotations."),
        ]),
        ("PHASE 6 — DATA SCIENCE LIBRARIES", "Day 31–36 • NumPy, Pandas, Matplotlib + project", [
            ("NumPy Introduction — Arrays aur Vectorization", "Fast numerical computing."),
            ("NumPy Operations — Slicing, Broadcasting, Aggregations", "Array math mastery."),
            ("Pandas — Series aur DataFrame Basics", "Tabular data handling."),
            ("Pandas — Filtering, GroupBy, Merge", "Real data analysis."),
            ("Matplotlib — Charts aur Visualization", "Data storytelling."),
            ("Data Science Mini Project — Dataset Analysis", "End-to-end analysis."),
        ]),
        ("PHASE 7 — REAL-WORLD LIBRARIES", "Day 37–42 • APIs, Web, Database, GUI, Automation", [
            ("HTTP aur requests Library — Web se Data", "API calls karna."),
            ("Flask Introduction — Pehla Web App", "Server-side basics."),
            ("Flask Routes, Templates aur Forms", "Dynamic web pages."),
            ("SQLite Databases from Python", "Data persistence."),
            ("GUI with tkinter — Desktop Apps", "Visual applications."),
            ("Automation Scripts — Real Life Tasks", "File/rename/email automation."),
        ]),
        ("PHASE 8 — FINAL PROJECTS & CAREER", "Day 43–45 • Test, Git, Final Project", [
            ("Python Revision + Mega Quiz", "45 din ka test."),
            ("Git aur GitHub — Version Control", "Code hosting aur collaboration."),
            ("Final Project — Complete Python Application", "Portfolio-ready build."),
        ]),
        # ===== NEW ADVANCED TRACK =====
        ("PHASE 9 — ADVANCED FUNCTIONS & FUNCTIONAL PROGRAMMING", "Day 46–50 • Functions ko pro level pe le jao", [
            ("Recursion Mastery — Base Cases, Call Stack, Classic Problems", "Factorial se Tower of Hanoi tak."),
            ("Lambda Functions, map(), filter(), reduce()", "Functional toolkit."),
            ("Closures, First-Class Functions aur LEGB Scope Rules", "Functions jo functions return karte hain."),
            ("Decorators — Function Wrappers aur @syntax", "Code bina modify kiye extend karna."),
            ("Decorators with Arguments + Real Patterns (timing, logging, auth)", "Production-grade decorators."),
        ]),
        ("PHASE 10 — OOP MASTERY", "Day 51–55 • OOP ko depth mein", [
            ("Class vs Instance Attributes, classmethod & staticmethod", "Class-level behavior."),
            ("Properties, Getters/Setters — Pythonic Encapsulation", "@property magic."),
            ("Dunder Methods — __str__, __len__, __add__, Operator Overloading", "Objects ko Python-native banana."),
            ("Composition vs Inheritance — Sahi Design Decisions", "HAS-A vs IS-A."),
            ("Abstract Base Classes + Mini Project: Shape Hierarchy", "Interfaces aur contracts."),
        ]),
        ("PHASE 11 — PYTHON INTERNALS & PERFORMANCE", "Day 56–60 • Andar ki baat samjho", [
            ("Memory Management, Garbage Collection aur Mutability Internals", "Objects memory mein kaise rehte hain."),
            ("collections Module — Counter, defaultdict, deque, namedtuple", "Power-packed data structures."),
            ("Time Complexity & Big-O for Python Developers", "Code kitna fast hai?"),
            ("Efficient Python — Comprehensions vs Loops, Sets, String Building", "Speed differences practically."),
            ("Profiling & Optimization — timeit, cProfile", "Measure karo, phir optimize karo."),
        ]),
        ("PHASE 12 — CONCURRENCY & PARALLELISM", "Day 61–65 • Ek saath kaam karna", [
            ("Threading — Threads, Locks, Race Conditions", "Concurrency basics."),
            ("Multiprocessing — Process Pools, CPU-bound Work", "True parallelism."),
            ("asyncio Introduction — Event Loop, async/await", "Modern async Python."),
            ("Async in Practice — aiohttp, gather(), Rate Limiting", "Real async API calls."),
            ("GIL aur Concurrency Patterns — Kab Kya Use Karein", "Decision framework."),
        ]),
        ("PHASE 13 — TESTING, DEBUGGING & QUALITY", "Day 66–70 • Professional code likhna", [
            ("unittest — Test Cases, Assertions, Test Discovery", "Testing foundation."),
            ("pytest — Fixtures, Parametrize, Better Assertions", "Modern testing."),
            ("Mocking & Patching — External Dependencies Test Karna", "Isolated tests."),
            ("Debugging Like a Pro — pdb, Breakpoints, Tracebacks", "Bugs efficiently pakadna."),
            ("Logging, PEP 8 aur Linters (flake8, black)", "Clean, maintainable code."),
        ]),
        ("PHASE 14 — DATA, DATABASES & APIs", "Day 71–75 • Real data ke saath kaam", [
            ("SQLite from Python — sqlite3 aur CRUD Operations", "Database programming."),
            ("CSV, JSON aur Real Data Processing Pipelines", "Data transformation workflows."),
            ("Web Scraping — requests + BeautifulSoup", "Web se data nikalna, ethically."),
            ("REST APIs — Consumption, Authentication, Pagination", "Real-world API integration."),
            ("Building Your Own API — FastAPI Introduction", "Modern Python web APIs."),
        ]),
        ("PHASE 15 — DATA STRUCTURES & ALGORITHMS PART 1", "Day 76–80 • Interview preparation shuru", [
            ("Big-O Notation Deep Dive with Python Examples", "Algorithm analysis."),
            ("Arrays & Strings — Two Pointers, Sliding Window", "Classic techniques."),
            ("Hashing — Dictionaries aur Sets se Problem Solving", "O(1) lookups ki power."),
            ("Stacks & Queues — Implementation + Classic Problems", "LIFO/FIFO mastery."),
            ("Linked Lists — Singly, Doubly, Interview Problems", "Pointer manipulation."),
        ]),
        ("PHASE 16 — DATA STRUCTURES & ALGORITHMS PART 2", "Day 81–85 • Advanced DSA", [
            ("Trees & Binary Search Trees — Traversals", "Hierarchical data."),
            ("Graphs — BFS, DFS, Adjacency Lists", "Networks aur connections."),
            ("Sorting & Binary Search — Implementation + Applications", "Fundamental algorithms."),
            ("Dynamic Programming Introduction — Memoization", "Optimization technique."),
            ("Greedy Algorithms + Practice Contest (10 Problems)", "Speed building."),
        ]),
        ("PHASE 17 — CAPSTONE, TOOLING & CAREER", "Day 86–90 • Professional developer bano", [
            ("Git & GitHub Pro — Branching, Pull Requests, Collaboration", "Team workflows."),
            ("Packaging — Apni Python Library banake Distribute Karna", "pip install your-own-lib."),
            ("Virtual Environments aur Dependency Management", "Project isolation."),
            ("Capstone Project — Full Application, Planning to Deployment", "Portfolio centerpiece."),
            ("Career Roadmap — Portfolio, Resume, Interview Prep, Specializations", "Python se career tak."),
        ]),
    ],
    "webdev": [
        ("PHASE 1 — HTML FOUNDATIONS", "Day 1–5 • Web ke building blocks", [
            ("Web Kaise Kaam Karta Hai + HTML Introduction", "Browsers, servers, aur pehla HTML page."),
            ("HTML Tags, Attributes aur Document Structure", "Elements, nesting, head/body."),
            ("Lists, Links, Images aur Media", "Content types aur navigation."),
            ("Tables aur Forms — Input Types, Validation", "User se data lena."),
            ("Semantic HTML, SEO Basics + Project: Personal Profile Page", "Meaningful markup + pehla project."),
        ]),
        ("PHASE 2 — CSS MASTERY", "Day 6–10 • Styling aur layout", [
            ("CSS Introduction — Selectors, Colors, Specificity", "Styling rules aur cascade."),
            ("Box Model, Display aur Positioning", "Layout fundamentals."),
            ("Typography, Google Fonts aur Units (px, em, rem)", "Professional text styling."),
            ("Flexbox Complete Guide", "One-dimensional layouts."),
            ("CSS Grid + Responsive Design + Project: Landing Page", "Two-dimensional layouts + project."),
        ]),
        ("PHASE 3 — JAVASCRIPT BASICS", "Day 11–15 • Interactivity", [
            ("JavaScript Introduction — Variables, Types, Console", "Programming in the browser."),
            ("Conditionals, Loops aur Functions", "Logic aur repetition."),
            ("Arrays aur Objects — Data Handling", "Complex data structures."),
            ("DOM Manipulation — Select, Change, Create", "Page ko live control karna."),
            ("Events + Project: Interactive Quiz App", "User interactions + project."),
        ]),
        ("PHASE 4 — ADVANCED JAVASCRIPT", "Day 16–20 • Modern JS", [
            ("ES6+ — Arrow Functions, Template Literals, Destructuring", "Modern syntax."),
            ("Array Methods — map, filter, reduce, find", "Functional data processing."),
            ("Fetch API, JSON aur Network Requests", "Server se data."),
            ("localStorage aur State Management Basics", "Data persistence in browser."),
            ("ES6 Modules + Project: Todo App", "Code organization + project."),
        ]),
        ("PHASE 5 — REAL-WORLD SKILLS", "Day 21–25 • Production techniques", [
            ("CSS Animations, Transitions aur Micro-interactions", "Polished user experience."),
            ("Form Validation — UX aur Security Basics", "Robust inputs."),
            ("Responsive Navigation — Hamburger Menu, Mobile First", "Mobile-first design."),
            ("Working with Real APIs — Weather App Project", "Live data integration."),
            ("Portfolio Website — Complete Build", "Career asset banate hue seekhna."),
        ]),
        ("PHASE 6 — DEPLOY & CAREER", "Day 26–30 • Ship karna", [
            ("Git & GitHub for Web Developers", "Version control."),
            ("Hosting — GitHub Pages, Netlify, Vercel", "Free deployment."),
            ("Tailwind CSS Introduction — Utility-First Workflow", "Modern styling."),
            ("React Introduction — Components, Props, State", "Framework preview."),
            ("Final Project + Web Development Career Roadmap", "Capstone + aage ka plan."),
        ]),
    ],
    "java": [
        ("PHASE 1 — FOUNDATIONS", "Day 1–5 • Java setup aur basics", [
            ("Java Introduction, JVM/JDK/JRE aur Setup", "Java ecosystem samajhna."),
            ("Variables, Data Types aur Type Casting", "Strong typing ki duniya."),
            ("Operators aur User Input (Scanner)", "Calculations aur interaction."),
            ("Conditional Statements — if, else, switch", "Decision making."),
            ("Loops — for, while, do-while + Patterns", "Iteration mastery."),
        ]),
        ("PHASE 2 — CORE JAVA", "Day 6–10 • Building blocks", [
            ("Arrays — 1D, 2D aur Array Algorithms", "Data collections."),
            ("Strings aur String Methods", "Text processing."),
            ("Methods, Parameters, Return Types aur Overloading", "Code organization."),
            ("OOP Introduction — Classes aur Objects", "Object-oriented thinking."),
            ("Constructors, this keyword aur Object Lifecycle", "Object creation patterns."),
        ]),
        ("PHASE 3 — OOP DEEP DIVE", "Day 11–15 • OOP mastery", [
            ("Inheritance — extends, super, Method Overriding", "Hierarchical reuse."),
            ("Polymorphism — Runtime vs Compile Time", "Dynamic behavior."),
            ("Abstraction — Abstract Classes aur Interfaces", "Contracts aur blueprints."),
            ("Encapsulation, static, final aur Access Modifiers", "Control aur protection."),
            ("Packages, Imports + Mini Project: Employee Management", "Organization + project."),
        ]),
        ("PHASE 4 — COLLECTIONS, EXCEPTIONS & FILES", "Day 16–20 • Real data handling", [
            ("Exception Handling — try, catch, finally, throw", "Robust programs."),
            ("Collections — ArrayList, LinkedList, List Interface", "Dynamic data."),
            ("Collections — HashMap, HashSet aur Map Interface", "Key-value data."),
            ("Generics Introduction", "Type-safe collections."),
            ("File I/O — Reading aur Writing Files", "Persistence."),
        ]),
        ("PHASE 5 — ADVANCED JAVA", "Day 21–25 • Modern Java", [
            ("Lambda Expressions aur Stream API", "Functional Java."),
            ("Multithreading Basics — Threads, Runnable, Synchronization", "Concurrent programming."),
            ("JDBC — MySQL Connection, CRUD Operations", "Database programming."),
            ("GUI Introduction — Swing Basics", "Desktop apps."),
            ("Spring Boot Hello World — REST API Introduction", "Industry framework."),
        ]),
        ("PHASE 6 — PROJECTS & CAREER", "Day 26–30 • Portfolio banao", [
            ("Project: Console Banking Application", "Full OOP project."),
            ("Project: Library Management System", "Real-world CRUD."),
            ("DSA in Java — Arrays, Strings, Common Patterns", "Interview prep."),
            ("Git, GitHub aur Java Projects Portfolio", "Professional workflow."),
            ("Java Interview Prep + Career Roadmap", "Placement ready."),
        ]),
    ],
    "cpp": [
        ("PHASE 1 — FOUNDATIONS", "Day 1–5 • C++ basics", [
            ("C++ Introduction, Compiler aur Setup (g++/VS Code)", "Build process samajhna."),
            ("Variables, Data Types aur const", "Memory-level thinking."),
            ("Operators, Input/Output (cin/cout)", "I/O streams."),
            ("Conditionals — if, else, switch", "Decision making."),
            ("Loops — for, while, do-while + Patterns", "Iteration mastery."),
        ]),
        ("PHASE 2 — CORE C++", "Day 6–10 • Core concepts", [
            ("Functions, Overloading aur Default Arguments", "Abstraction basics."),
            ("Arrays aur Array Algorithms", "Contiguous data."),
            ("Strings — std::string Methods", "Text handling."),
            ("Pointers — Memory Addresses, Pointer Arithmetic", "C++ ka sabse powerful concept."),
            ("References aur Pass by Value vs Reference", "Function parameter mastery."),
        ]),
        ("PHASE 3 — OOP IN C++", "Day 11–15 • Object-oriented C++", [
            ("Classes aur Objects — Access Specifiers", "Encapsulation."),
            ("Constructors, Destructors aur Initializer Lists", "Object lifecycle."),
            ("Inheritance aur protected", "Hierarchical design."),
            ("Polymorphism — virtual Functions, Abstract Classes", "Runtime polymorphism."),
            ("Templates — Function aur Class Templates", "Generic programming."),
        ]),
        ("PHASE 4 — MEMORY & STL", "Day 16–20 • Memory aur standard library", [
            ("Dynamic Memory — new, delete, Memory Leaks", "Manual memory management."),
            ("Smart Pointers — unique_ptr, shared_ptr", "Modern memory safety."),
            ("STL — vector aur string Deep Dive", "Essential containers."),
            ("STL — map, set, unordered_map + Algorithms", "Associative containers."),
            ("File I/O — ifstream, ofstream", "File persistence."),
        ]),
        ("PHASE 5 — DSA FOUNDATIONS", "Day 21–25 • Algorithms", [
            ("Time Complexity aur Big-O with C++ Examples", "Efficiency analysis."),
            ("Sorting Algorithms — Bubble, Selection, Insertion + std::sort", "Sorting mastery."),
            ("Searching — Linear aur Binary Search", "Fast lookups."),
            ("Recursion — Call Stack, Classic Problems", "Recursive thinking."),
            ("Stacks, Queues (STL) aur Linked List Introduction", "Linear data structures."),
        ]),
        ("PHASE 6 — PROJECTS & COMPETITIVE PROGRAMMING", "Day 26–30 • Practice aur career", [
            ("Project: Tic-Tac-Toe (OOP Design)", "Game logic + OOP."),
            ("Project: Bank Account Manager (File Storage)", "CRUD + persistence."),
            ("Competitive Programming Introduction — Fast I/O, Templates", "CP setup."),
            ("Practice Contest — 10 Problems (Arrays, Strings, Math)", "Problem solving speed."),
            ("Interview Patterns + DSA Roadmap", "Aage ka plan."),
        ]),
    ],
    "sql": [
        ("PHASE 1 — SQL FOUNDATIONS", "Day 1–5 • Query basics", [
            ("Databases Introduction + MySQL Setup", "RDBMS concepts aur setup."),
            ("SELECT, WHERE, Operators — Data Filtering", "Data retrieval basics."),
            ("ORDER BY, LIMIT, DISTINCT — Results Control", "Query refinement."),
            ("Aggregate Functions — COUNT, SUM, AVG, MIN, MAX", "Data summarization."),
            ("GROUP BY aur HAVING — Grouped Analysis", "Aggregation power."),
        ]),
        ("PHASE 2 — INTERMEDIATE SQL", "Day 6–10 • Real queries", [
            ("JOINs — INNER, LEFT, RIGHT, FULL", "Multi-table queries."),
            ("Subqueries — Nested Queries aur Derived Tables", "Query within query."),
            ("String, Date aur Math Functions", "Data manipulation."),
            ("CASE Statements aur Conditional Logic", "If-else in SQL."),
            ("Views — Reusable Queries", "Virtual tables."),
        ]),
        ("PHASE 3 — ADVANCED SQL", "Day 11–15 • Pro-level SQL", [
            ("Window Functions — ROW_NUMBER, RANK, OVER", "Analytics queries."),
            ("CTEs — WITH Clause, Recursive Queries", "Readable complex queries."),
            ("Indexes aur Query Performance (EXPLAIN)", "Speed optimization."),
            ("Stored Procedures aur Functions", "Database programming."),
            ("Transactions, ACID aur Triggers", "Data integrity."),
        ]),
        ("PHASE 4 — PROJECTS & CAREER", "Day 16–20 • Applied SQL", [
            ("Database Design — ER Diagrams, Normalization", "Schema design."),
            ("Python + SQL Integration", "Programming + data."),
            ("Project: Sales Analytics — Real Business Queries", "Portfolio project."),
            ("SQL Interview Questions — Top 30 Patterns", "Interview prep."),
            ("Career Roadmap — Data Analyst/Engineer Paths", "Next steps."),
        ]),
    ],
}


def extract_h1(path):
    try:
        src = open(path, encoding="utf-8").read()
        m = re.search(r"<h1>(.*?)</h1>", src, re.S)
        if m:
            return H.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip()
    except OSError:
        pass
    return None


def build():
    data = {}
    for cid, meta in COURSES.items():
        lessons_seen = {}
        phases = []
        day = 0
        for pname, ptag, items in CURRICULUM[cid]:
            lessons = []
            for title, desc in items:
                day += 1
                f = "day%d.html" % day
                path = os.path.join(ROOT, "lessons", cid, f)
                h1 = extract_h1(path) or title
                lessons.append({
                    "file": f, "num": "DAY %d" % day, "n": day,
                    "title": title, "desc": desc, "h1": h1,
                    "exists": os.path.exists(path),
                })
                lessons_seen[day] = True
            phases.append({"name": pname, "tag": ptag, "lessons": lessons})
        data[cid] = dict(meta)
        data[cid]["phases"] = phases

    with open(os.path.join(ROOT, "js", "data.js"), "w", encoding="utf-8") as f:
        f.write("/* PyHero — course data (auto-generated by tools/build-data.py) */\nvar COURSES = ")
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write(";\n")

    # search index across all courses (only existing lessons)
    idx = []
    for cid in COURSES:
        for ph in data[cid]["phases"]:
            for l in ph["lessons"]:
                if not l["exists"]:
                    continue
                path = os.path.join(ROOT, "lessons", cid, l["file"])
                src = open(path, encoding="utf-8").read()
                body = re.sub(r"<script.*?</script>", "", src, flags=re.S)
                body = H.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", body)))
                idx.append({"c": cid, "n": l["n"], "t": l["h1"], "x": body[:6000]})
    with open(os.path.join(ROOT, "js", "search-index.js"), "w", encoding="utf-8") as f:
        f.write("/* PyHero — search index (auto-generated) */\nvar SEARCH_INDEX = ")
        json.dump(idx, f, ensure_ascii=False)
        f.write(";\n")

    total = sum(len(ph["lessons"]) for c in data.values() for ph in c["phases"])
    existing = sum(1 for c in data.values() for ph in c["phases"] for l in ph["lessons"] if l["exists"])
    print("data.js written — %d lessons planned, %d files exist" % (total, existing))
    for cid, c in data.items():
        ex = sum(1 for ph in c["phases"] for l in ph["lessons"] if l["exists"])
        print("  %-7s %2d/%d files" % (cid, ex, len(c["phases"][0]["lessons"]) and sum(len(ph['lessons']) for ph in c['phases'])))


if __name__ == "__main__":
    build()
