// Quiz Questions Database - 16 Subjects, 21 questions each (7 Easy, 7 Medium, 7 Hard)
export const quizQuestions = {
  java: {
    name: "Java",
    icon: "☕",
    description: "Object-oriented, class-based programming language designed for portability and write-once-run-anywhere execution.",
    easy: [
      { id: "java_e1", question: "Which component is used to compile Java code?", options: ["JVM", "JDK", "JRE", "JIT"], answer: "JDK" },
      { id: "java_e2", question: "What is the default value of an uninitialized boolean instance variable?", options: ["true", "false", "null", "0"], answer: "false" },
      { id: "java_e3", question: "Which of these is a correct declaration of a main method?", options: ["public void main(String[] args)", "public static void main(String args[])", "static void main(String[] args)", "public static int main(String[] args)"], answer: "public static void main(String args[])" },
      { id: "java_e4", question: "Which keyword is used to import a package in Java?", options: ["package", "include", "import", "using"], answer: "import" },
      { id: "java_e5", question: "Which data type is used to store fractional numbers in Java?", options: ["int", "double", "char", "boolean"], answer: "double" },
      { id: "java_e6", question: "Which operator is used to compare two values for equality in Java?", options: ["=", "==", "equals", "compare"], answer: "==" },
      { id: "java_e7", question: "What is the index of the first element in a Java array?", options: ["-1", "0", "1", "Depends on size"], answer: "0" }
    ],
    medium: [
      { id: "java_m1", question: "Which of the following is NOT a checked exception in Java?", options: ["IOException", "SQLException", "NullPointerException", "ClassNotFoundException"], answer: "NullPointerException" },
      { id: "java_m2", question: "What is the parent class of all Exceptions in Java?", options: ["Throwable", "Error", "Exception", "RuntimeException"], answer: "Throwable" },
      { id: "java_m3", question: "Which modifier makes a variable thread-safe and ensures its changes are visible immediately to other threads?", options: ["final", "volatile", "transient", "synchronized"], answer: "volatile" },
      { id: "java_m4", question: "Which of these classes is synchronized and thread-safe?", options: ["StringBuilder", "StringBuffer", "ArrayList", "HashMap"], answer: "StringBuffer" },
      { id: "java_m5", question: "What is the default layout manager for a JFrame in Swing?", options: ["FlowLayout", "BorderLayout", "GridLayout", "BoxLayout"], answer: "BorderLayout" },
      { id: "java_m6", question: "Which keyword prevents a class from being inherited?", options: ["static", "abstract", "final", "private"], answer: "final" },
      { id: "java_m7", question: "Which interface should a class implement to enable cloning?", options: ["Cloneable", "Serializable", "Runnable", "Comparable"], answer: "Cloneable" }
    ],
    hard: [
      { id: "java_h1", question: "What is the purpose of a PhantomReference in Java memory management?", options: ["To prevent garbage collection", "To check if an object is about to be reclaimed", "To resurrect finalized objects", "To speed up allocation"], answer: "To check if an object is about to be reclaimed" },
      { id: "java_h2", question: "Which garbage collector was introduced as default in Java 9?", options: ["Serial GC", "Parallel GC", "CMS GC", "G1 GC"], answer: "G1 GC" },
      { id: "java_h3", question: "What happens when a generic type is compiled in Java?", options: ["Type preservation", "Type erasure", "Type casting", "Dynamic translation"], answer: "Type erasure" },
      { id: "java_h4", question: "Which of the following is true about Java's classloader hierarchy?", options: ["Bootstrap loads application classes", "Platform loads extension classes", "Application loads JDK internal classes", "Custom loads bootstrap classes"], answer: "Platform loads extension classes" },
      { id: "java_h5", question: "What is the default size of the young generation survivor space relative to eden space?", options: ["1:1", "1:8", "2:8", "1:4"], answer: "1:8" },
      { id: "java_h6", question: "Which instruction set does Java bytecode target?", options: ["x86 CPU", "Stack-based virtual machine", "Register-based virtual machine", "RISC pipeline"], answer: "Stack-based virtual machine" },
      { id: "java_h7", question: "What is a major difference between dynamic proxies and CGLIB?", options: ["Dynamic proxies require interfaces; CGLIB subclassing", "CGLIB is built-in; Dynamic proxies require external JARs", "Dynamic proxies are faster; CGLIB is slower", "There is no functional difference"], answer: "Dynamic proxies require interfaces; CGLIB subclassing" }
    ]
  },
  python: {
    name: "Python",
    icon: "🐍",
    description: "High-level, interpreted programming language known for its readability, versatility, and broad support in data science.",
    easy: [
      { id: "python_e1", question: "Which keyword is used to define a function in Python?", options: ["func", "def", "function", "define"], answer: "def" },
      { id: "python_e2", question: "What is the correct syntax to output 'Hello World' in Python?", options: ["print('Hello World')", "echo('Hello World')", "System.out.println('Hello World')", "console.log('Hello World')"], answer: "print('Hello World')" },
      { id: "python_e3", question: "How do you start a single-line comment in Python?", options: ["//", "/*", "#", "--"], answer: "#" },
      { id: "python_e4", question: "Which data type is used to store multiple items in an ordered, changeable sequence?", options: ["List", "Tuple", "Set", "Dictionary"], answer: "List" },
      { id: "python_e5", question: "How do you create a variable in Python?", options: ["x = 5", "int x = 5", "var x = 5", "declare x = 5"], answer: "x = 5" },
      { id: "python_e6", question: "Which method is used to convert a string to lowercase?", options: ["lower()", "toLowerCase()", "minimize()", "down()"], answer: "lower()" },
      { id: "python_e7", question: "What does the range(5) function generate in Python?", options: ["0 to 4", "0 to 5", "1 to 5", "1 to 4"], answer: "0 to 4" }
    ],
    medium: [
      { id: "python_m1", question: "What is the value of '3 * 1 ** 3' in Python?", options: ["3", "1", "9", "27"], answer: "3" },
      { id: "python_m2", question: "Which method is used to add an item to the end of a list?", options: ["add()", "insert()", "append()", "push()"], answer: "append()" },
      { id: "python_m3", question: "What is the output of 'print(type([]))'?", options: ["<class 'list'>", "<class 'tuple'>", "<class 'array'>", "<class 'dict'>"], answer: "<class 'list'>" },
      { id: "python_m4", question: "How do you catch exceptions in Python?", options: ["try / except", "try / catch", "try / error", "attempt / handle"], answer: "try / except" },
      { id: "python_m5", question: "What is the difference between a list and a tuple in Python?", options: ["Lists are immutable; tuples are mutable", "Lists are mutable; tuples are immutable", "Lists cannot contain duplicates; tuples can", "Lists use parentheses; tuples use brackets"], answer: "Lists are mutable; tuples are immutable" },
      { id: "python_m6", question: "What is the purpose of the '__init__' method in Python classes?", options: ["To delete objects", "To initialize class instances", "To import libraries", "To define class methods"], answer: "To initialize class instances" },
      { id: "python_m7", question: "Which built-in module is used for regular expressions?", options: ["regex", "re", "patterns", "match"], answer: "re" }
    ],
    hard: [
      { id: "python_h1", question: "What is a metaclass in Python?", options: ["A class that inherits from another class", "A class whose instances are classes", "A helper class for decorators", "A module containing utility functions"], answer: "A class whose instances are classes" },
      { id: "python_h2", question: "How does the Global Interpreter Lock (GIL) affect Python threads?", options: ["It enables multi-core CPU usage for threads", "It restricts threads to run one at a time on a single core", "It prevents memory leaks entirely", "It replaces the garbage collector"], answer: "It restricts threads to run one at a time on a single core" },
      { id: "python_h3", question: "What is the output of 'print(2 == 2.0)' in Python?", options: ["True", "False", "TypeError", "None"], answer: "True" },
      { id: "python_h4", question: "What is the purpose of 'sys.setrecursionlimit(limit)'?", options: ["To speed up recurrences", "To adjust maximum recursion depth", "To allocate stack frames dynamically", "To avoid function overrides"], answer: "To adjust maximum recursion depth" },
      { id: "python_h5", question: "What does the 'yield' keyword do in Python?", options: ["Ends a function execution immediately", "Pauses a function and returns a generator iterator", "Allocates memory for a list", "Triggers garbage collection"], answer: "Pauses a function and returns a generator iterator" },
      { id: "python_h6", question: "What is the behavior of the default arguments evaluation in Python?", options: ["Evaluated on every call", "Evaluated once when the function is defined", "Evaluated dynamically based on arguments", "Evaluated asynchronously"], answer: "Evaluated once when the function is defined" },
      { id: "python_h7", question: "Which descriptor method is called when looking up an attribute on an object?", options: ["__get__", "__set__", "__getattr__", "__getattribute__"], answer: "__get__" }
    ]
  },
  c: {
    name: "C",
    icon: "🧩",
    description: "General-purpose, procedural programming language that provides low-level memory access and close-to-hardware execution.",
    easy: [
      { id: "c_e1", question: "Which library function is used to print text to the screen in C?", options: ["print()", "printf()", "cout", "system.out.print()"], answer: "printf()" },
      { id: "c_e2", question: "Which operator is used to get the address of a variable in C?", options: ["*", "&", "@", "$"], answer: "&" },
      { id: "c_e3", question: "How do you declare a pointer variable in C?", options: ["int *p;", "int &p;", "pointer p;", "int p*;"], answer: "int *p;" },
      { id: "c_e4", question: "What is the format specifier for printing integers in C?", options: ["%f", "%c", "%d", "%s"], answer: "%d" },
      { id: "c_e5", question: "Which keyword is used to declare a structure in C?", options: ["struct", "class", "union", "typedef"], answer: "struct" },
      { id: "c_e6", question: "What is the correct syntax for a for loop in C?", options: ["for(i=0; i<10; i++)", "for i in range(10):", "for(i to 10)", "loop(i=0; i<10)"], answer: "for(i=0; i<10; i++)" },
      { id: "c_e7", question: "Which function allocates block of memory in bytes dynamically?", options: ["malloc()", "calloc()", "realloc()", "free()"], answer: "malloc()" }
    ],
    medium: [
      { id: "c_m1", question: "What is the size of 'char' data type in C?", options: ["1 byte", "2 bytes", "4 bytes", "Depends on OS"], answer: "1 byte" },
      { id: "c_m2", question: "Which of the following creates a read-only variable in C?", options: ["static", "volatile", "const", "register"], answer: "const" },
      { id: "c_m3", question: "What happens if a negative index is accessed in a C array?", options: ["Compilation error", "Runtime exception", "Undefined behavior", "Returns 0"], answer: "Undefined behavior" },
      { id: "c_m4", question: "What is the purpose of the 'sizeof' operator in C?", options: ["Returns the size of a file", "Returns the size in bytes of a data type/variable", "Calculates array dimensions", "Returns binary capacity"], answer: "Returns the size in bytes of a data type/variable" },
      { id: "c_m5", question: "Which keyword is used to alias existing types in C?", options: ["define", "typedef", "struct", "alias"], answer: "typedef" },
      { id: "c_m6", question: "What value does a boolean statement evaluate to if true in C (standard)?", options: ["1", "true", "Any non-zero value", "0"], answer: "Any non-zero value" },
      { id: "c_m7", question: "What is the difference between malloc() and calloc()?", options: ["malloc initializes memory to zero; calloc does not", "calloc initializes memory to zero; malloc does not", "malloc handles structures; calloc handles pointers", "They are identical"], answer: "calloc initializes memory to zero; malloc does not" }
    ],
    hard: [
      { id: "c_h1", question: "What is a 'dangling pointer' in C?", options: ["A pointer pointing to null", "A pointer pointing to a freed memory location", "An uninitialized pointer", "A pointer pointing to another pointer"], answer: "A pointer pointing to a freed memory location" },
      { id: "c_h2", question: "What is the output of 'sizeof(void*)' on a 64-bit architecture?", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"], answer: "8 bytes" },
      { id: "c_h3", question: "Which keyword ensures a variable is loaded from RAM rather than a CPU register?", options: ["static", "extern", "volatile", "register"], answer: "volatile" },
      { id: "c_h4", question: "What is the purpose of the 'restrict' keyword in C pointers?", options: ["Restricts pointer arithmetic", "Informs the compiler that pointers do not alias", "Limits array length", "Forces pointer alignment"], answer: "Informs the compiler that pointers do not alias" },
      { id: "c_h5", question: "What is a 'flexible array member' in C?", options: ["An array of variable sizes passed as parameter", "An array declared with no size at the end of a structure", "A multi-dimensional pointer", "A list implemented in assembly"], answer: "An array declared with no size at the end of a structure" },
      { id: "c_h6", question: "Which phase of compilation resolves preprocessor macros in C?", options: ["Pre-processing", "Compilation", "Assembly", "Linking"], answer: "Pre-processing" },
      { id: "c_h7", question: "What is the behavior of bit field declaration in struct?", options: ["Specifies field variables in bits", "Specifies memory layout in bytes", "Limits pointer offsets", "Alters CPU architecture registers"], answer: "Specifies field variables in bits" }
    ]
  },
  cpp: {
    name: "C++",
    icon: "💎",
    description: "Extension of C supporting object-oriented, generic, and functional programming features with low-level capability.",
    easy: [
      { id: "cpp_e1", question: "Which library is used to output text in C++?", options: ["<stdio.h>", "<iostream>", "<conio.h>", "<string>"], answer: "<iostream>" },
      { id: "cpp_e2", question: "Which operator is used to write output to console in C++?", options: [">>", "<<", "::", "->"], answer: "<<" },
      { id: "cpp_e3", question: "Which keyword is used to create a class in C++?", options: ["class", "struct", "object", "blueprint"], answer: "class" },
      { id: "cpp_e4", question: "How do you write a comment in C++?", options: ["#", "//", "/* */", "Both // and /* */"], answer: "Both // and /* */" },
      { id: "cpp_e5", question: "Which OOP concept allows a class to inherit members from another class?", options: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], answer: "Inheritance" },
      { id: "cpp_e6", question: "What is the default access specifier for class members in C++?", options: ["public", "private", "protected", "friend"], answer: "private" },
      { id: "cpp_e7", question: "Which operator is used to dynamically allocate memory in C++?", options: ["malloc()", "new", "alloc()", "create"], answer: "new" }
    ],
    medium: [
      { id: "cpp_m1", question: "What is a reference variable in C++?", options: ["An alias for an existing variable", "A pointer containing address", "A copy of another variable", "A temporary register"], answer: "An alias for an existing variable" },
      { id: "cpp_m2", question: "Which function cannot be inherited in C++?", options: ["Virtual functions", "Friend functions", "Constructors", "Destructors"], answer: "Constructors" },
      { id: "cpp_m3", question: "What is the purpose of 'std::vector' in C++?", options: ["Stores fixed size arrays", "Represents coordinates", "Provides dynamic array storage", "Handles system interrupts"], answer: "Provides dynamic array storage" },
      { id: "cpp_m4", question: "What keyword is used to declare virtual functions?", options: ["virtual", "override", "abstract", "pure"], answer: "virtual" },
      { id: "cpp_m5", question: "Which of these handles exceptions in C++?", options: ["try / catch", "try / except", "throw / handle", "catch / throw"], answer: "try / catch" },
      { id: "cpp_m6", question: "What is a friend function in C++?", options: ["A function inside subclass", "A function that has access to private/protected members of class", "A constructor overload", "An inline utility function"], answer: "A function that has access to private/protected members of class" },
      { id: "cpp_m7", question: "Which manipulator is used to flush output buffer and start a new line?", options: ["\n", "endl", "flush", "newline"], answer: "endl" }
    ],
    hard: [
      { id: "cpp_h1", question: "What is the Diamond Problem in C++?", options: ["Circular template instantiations", "Multiple inheritance leading to two copies of base class", "Infinite recursion in virtual methods", "Syntax error in friend classes"], answer: "Multiple inheritance leading to two copies of base class" },
      { id: "cpp_h2", question: "What is 'RAII' in C++?", options: ["Resource Acquisition Is Initialization", "Recursive Algorithm Implementation", "Runtime Access Inheritance Interface", "Random Array Index Increment"], answer: "Resource Acquisition Is Initialization" },
      { id: "cpp_h3", question: "Which smart pointer maintains a reference count of owners?", options: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "std::auto_ptr"], answer: "std::shared_ptr" },
      { id: "cpp_h4", question: "What is the purpose of 'std::move' in C++11?", options: ["Physically moves files", "Casts value to an rvalue reference", "Shifts binary bits", "Schedules async execution"], answer: "Casts value to an rvalue reference" },
      { id: "cpp_h5", question: "What does 'SFINAE' stand for in template metaprogramming?", options: ["Substituted Function Is Not An Error", "Substitution Failure Is Not An Error", "Standard File Interface Network Architecture Engine", "Static Function Inheritance Namespace Extension"], answer: "Substitution Failure Is Not An Error" },
      { id: "cpp_h6", question: "What is virtual inheritance used to resolve?", options: ["Slow virtual method tables", "The Diamond Problem", "Stack overflow in dynamic cast", "Class scope clashes"], answer: "The Diamond Problem" },
      { id: "cpp_h7", question: "What is the cost of dynamic_cast at runtime?", options: ["Zero overhead", "Constant time check", "Involves Runtime Type Information (RTTI) lookup", "Depends on array allocation"], answer: "Involves Runtime Type Information (RTTI) lookup" }
    ]
  },
  html: {
    name: "HTML",
    icon: "🌐",
    description: "Standard Markup Language for creating the core structure of web pages and document styling anchors.",
    easy: [
      { id: "html_e1", question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Tool Markup Language"], answer: "Hyper Text Markup Language" },
      { id: "html_e2", question: "Who is making the Web standards?", options: ["The World Wide Web Consortium (W3C)", "Google", "Mozilla", "Microsoft"], answer: "The World Wide Web Consortium (W3C)" },
      { id: "html_e3", question: "Choose the correct HTML element for the largest heading:", options: ["<heading>", "<h6>", "<head>", "<h1>"], answer: "<h1>" },
      { id: "html_e4", question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<br>", "<lb>", "<next>"], answer: "<br>" },
      { id: "html_e5", question: "Which HTML attribute is used to define inline styles?", options: ["font", "styles", "style", "class"], answer: "style" },
      { id: "html_e6", question: "What is the correct HTML for creating a hyperlink?", options: ["<a href='url'>Link</a>", "<a>url</a>", "<a url='url'>Link</a>", "<link href='url'>Link</link>"], answer: "<a href='url'>Link</a>" },
      { id: "html_e7", question: "How can you make a numbered list?", options: ["<ul>", "<list>", "<ol>", "<dl>"], answer: "<ol>" }
    ],
    medium: [
      { id: "html_m1", question: "Which HTML element is used to display a scalar measurement within a known range?", options: ["<meter>", "<progress>", "<range>", "<gauge>"], answer: "<meter>" },
      { id: "html_m2", question: "What is the purpose of the <details> tag in HTML5?", options: ["Provides meta descriptions", "Defines interactive widget to hide/show details", "Highlights list items", "Generates page info card"], answer: "Defines interactive widget to hide/show details" },
      { id: "html_m3", question: "Which input type represents a control for entering a number?", options: ["text", "number", "range", "digits"], answer: "number" },
      { id: "html_m4", question: "What is the correct HTML for making a checkbox?", options: ["<input type='checkbox'>", "<checkbox>", "<input type='check'>", "<check>"], answer: "<input type='checkbox'>" },
      { id: "html_m5", question: "Which tag is used to embed SVG content directly in HTML?", options: ["<svg>", "<embed>", "<object>", "<iframe>"], answer: "<svg>" },
      { id: "html_m6", question: "What does the 'target=\"_blank\"' attribute do in an anchor tag?", options: ["Opens link in same window", "Opens link in a new tab or window", "Triggers browser downloads", "Navigates parent frame"], answer: "Opens link in a new tab or window" },
      { id: "html_m7", question: "Which attribute is used to provide alternative text for an image?", options: ["title", "alt", "src", "desc"], answer: "alt" }
    ],
    hard: [
      { id: "html_h1", question: "What is the difference between 'async' and 'defer' attributes in the <script> tag?", options: ["async runs script while parsing; defer runs after DOM parsing completes", "defer blocks parsing; async is asynchronous", "They are identical in modern browsers", "defer loads local files only; async loads external CDN"], answer: "async runs script while parsing; defer runs after DOM parsing completes" },
      { id: "html_h2", question: "What is the role of the 'manifest' attribute in the <html> tag in HTML5?", options: ["Validates schema", "Specifies application cache config file", "Declares CSS configurations", "Provides search engine index rules"], answer: "Specifies application cache config file" },
      { id: "html_h3", question: "Which HTML5 API allows storing key-value pairs in the browser that persist beyond tab reload?", options: ["SessionStorage", "LocalStorage", "IndexedDB", "Cookies"], answer: "LocalStorage" },
      { id: "html_h4", question: "What does the semantic element <main> represent?", options: ["Header blocks", "Main content area of the document body", "Sidebar widgets", "Utility footer links"], answer: "Main content area of the document body" },
      { id: "html_h5", question: "Which element is used to group caption text to a figure container?", options: ["<figcaption>", "<caption-group>", "<label>", "<legend>"], answer: "<figcaption>" },
      { id: "html_h6", question: "What is the function of '<meta http-equiv=\"refresh\" content=\"30\">'?", options: ["Closes page after 30 seconds", "Reloads the page every 30 seconds", "Resets form elements in 30 seconds", "Checks connectivity"], answer: "Reloads the page every 30 seconds" },
      { id: "html_h7", question: "What does the 'preload' attribute in the <video> tag control?", options: ["Autoplay speed", "Buffering strategy before video playback", "Video resolution setting", "Codec preference"], answer: "Buffering strategy before video playback" }
    ]
  },
  css: {
    name: "CSS",
    icon: "🎨",
    description: "Cascading Style Sheets used to design colors, layouts, typography, animations, and responsive screen representations.",
    easy: [
      { id: "css_e1", question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets", "Computer Style Sheets"], answer: "Cascading Style Sheets" },
      { id: "css_e2", question: "Which HTML tag is used to define an internal style sheet?", options: ["<css>", "<script>", "<style>", "<link>"], answer: "<style>" },
      { id: "css_e3", question: "Which HTML attribute is used to refer to an external style sheet?", options: ["class", "id", "rel", "href"], answer: "href" },
      { id: "css_e4", question: "How do you insert a comment in a CSS file?", options: ["// comment", "/* comment */", "# comment", "' comment"], answer: "/* comment */" },
      { id: "css_e5", question: "Which CSS property is used to change the background color of an element?", options: ["color", "background-color", "bg-color", "bgcolor"], answer: "background-color" },
      { id: "css_e6", question: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], answer: "font-size" },
      { id: "css_e7", question: "How do you make text bold in CSS?", options: ["font-weight: bold;", "text-style: bold;", "font: bold;", "bold: true;"], answer: "font-weight: bold;" }
    ],
    medium: [
      { id: "css_m1", question: "What is the default position value for HTML elements?", options: ["relative", "absolute", "static", "fixed"], answer: "static" },
      { id: "css_m2", question: "Which CSS box-sizing property includes padding and border in width?", options: ["content-box", "border-box", "padding-box", "margin-box"], answer: "border-box" },
      { id: "css_m3", question: "How do you center an item horizontally and vertically using Flexbox?", options: ["justify-content: center; align-items: center;", "display: center;", "align: center; justify: center;", "margin: auto;"], answer: "justify-content: center; align-items: center;" },
      { id: "css_m4", question: "Which CSS pseudo-class matches elements when hovered by cursor?", options: [":active", ":focus", ":hover", ":visited"], answer: ":hover" },
      { id: "css_m5", question: "What is the difference between 'em' and 'rem' units?", options: ["em is relative to parent font-size; rem is relative to root font-size", "rem is relative to parent; em is relative to root", "em is fixed; rem is fluid", "There is no difference"], answer: "em is relative to parent font-size; rem is relative to root font-size" },
      { id: "css_m6", question: "Which property is used to change the font of an element?", options: ["font-family", "font-style", "typeface", "font-type"], answer: "font-family" },
      { id: "css_m7", question: "Which CSS property controls the layout overflow of scrollbars?", options: ["overflow", "scroll", "clip", "visible"], answer: "overflow" }
    ],
    hard: [
      { id: "css_h1", question: "What is CSS specificity order from highest to lowest?", options: ["Inline > ID > Class > Element", "ID > Inline > Class > Element", "Class > Inline > ID > Element", "Inline > Class > ID > Element"], answer: "Inline > ID > Class > Element" },
      { id: "css_h2", question: "How does the 'z-index' property behave when stacking elements?", options: ["Applies to all elements immediately", "Requires position static", "Works only on elements with position value other than static", "Overrides margins"], answer: "Works only on elements with position value other than static" },
      { id: "css_h3", question: "What is the output of grid-template-columns: repeat(2, 1fr 2fr)?", options: ["2 columns of equal ratio", "4 columns: 1fr, 2fr, 1fr, 2fr", "2 columns of 3fr", "Error in syntax"], answer: "4 columns: 1fr, 2fr, 1fr, 2fr" },
      { id: "css_h4", question: "What does the 'will-change' property do in CSS?", options: ["Alters element values dynamically", "Triggers hardware acceleration for future animations", "Creates transitions", "Enables script hooks"], answer: "Triggers hardware acceleration for future animations" },
      { id: "css_h5", question: "Which filter function adds shadow offsets to PNG icons cleanly?", options: ["box-shadow", "drop-shadow()", "blur()", "opacity()"], answer: "drop-shadow()" },
      { id: "css_h6", question: "What is a 'stacking context' in CSS?", options: ["A layer of Flex items", "A three-dimensional conceptual grouping of HTML elements", "An array structure of grid templates", "An animations timeline stack"], answer: "A three-dimensional conceptual grouping of HTML elements" },
      { id: "css_h7", question: "Which function allows math operations dynamically in CSS?", options: ["calc()", "math()", "val()", "scale()"], answer: "calc()" }
    ]
  },
  javascript: {
    name: "JavaScript",
    icon: "⚡",
    description: "Lightweight, interpreted, prototype-based scripting language that drives client-side page interactivity.",
    easy: [
      { id: "js_e1", question: "Inside which HTML element do we put JavaScript code?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], answer: "<script>" },
      { id: "js_e2", question: "What is the correct syntax to print to console in JavaScript?", options: ["console.log('Hello')", "console.print('Hello')", "print('Hello')", "log.console('Hello')"], answer: "console.log('Hello')" },
      { id: "js_e3", question: "Which keyword is used to declare a block-scoped local variable?", options: ["var", "let", "const", "Both let and const"], answer: "Both let and const" },
      { id: "js_e4", question: "How do you write an IF statement in JavaScript?", options: ["if i = 5 then", "if (i == 5)", "if i == 5 then", "if i = 5"], answer: "if (i == 5)" },
      { id: "js_e5", question: "How does a FOR loop start?", options: ["for (i = 0; i <= 5; i++)", "for (i = 0; i <= 5)", "for i = 1 to 5", "for (i <= 5; i++)"], answer: "for (i = 0; i <= 5; i++)" },
      { id: "js_e6", question: "Which method adds a new element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: "push()" },
      { id: "js_e7", question: "How do you write a single-line comment in JavaScript?", options: ["#", "//", "/*", "'"], answer: "//" }
    ],
    medium: [
      { id: "js_m1", question: "What is the output of 'typeof NaN'?", options: ["'number'", "'NaN'", "'undefined'", "'object'"], answer: "'number'" },
      { id: "js_m2", question: "What is the purpose of the 'Array.map()' method?", options: ["Filters matching items", "Creates a new array by performing a function on each element", "Sorts items", "Searches indices"], answer: "Creates a new array by performing a function on each element" },
      { id: "js_m3", question: "What is the difference between '==' and '==='?", options: ["== compares value only; === compares value and type", "=== compares value only; == compares value and type", "They are identical", "== is for structures; === is for strings"], answer: "== compares value only; === compares value and type" },
      { id: "js_m4", question: "How do you create an object in JavaScript?", options: ["const obj = {};", "const obj = [];", "const obj = Object.create();", "Both const obj = {}; and const obj = Object.create();"], answer: "Both const obj = {}; and const obj = Object.create();" },
      { id: "js_m5", question: "What does 'this' keyword refer to inside a method in an object?", options: ["Global window", "The object instance itself", "The local function scope", "Undefined"], answer: "The object instance itself" },
      { id: "js_m6", question: "Which method is used to parse a JSON string into a JavaScript object?", options: ["JSON.stringify()", "JSON.parse()", "Object.parse()", "JSON.toObject()"], answer: "JSON.parse()" },
      { id: "js_m7", question: "What does Promise.all() resolve to?", options: ["First resolved promise", "An array of values from all resolved promises", "Last resolved promise", "None"], answer: "An array of values from all resolved promises" }
    ],
    hard: [
      { id: "js_h1", question: "What is a 'closure' in JavaScript?", options: ["A method to close tabs", "A function that has access to its outer function scope even after outer function has returned", "A secure encryption key", "A compiler termination block"], answer: "A function that has access to its outer function scope even after outer function has returned" },
      { id: "js_h2", question: "What is the output of 'console.log(0.1 + 0.2 === 0.3)'?", options: ["True", "False", "TypeError", "NaN"], answer: "False" },
      { id: "js_h3", question: "Which feature allows properties and methods to be inherited across objects in JS?", options: ["Classes", "Prototypal Inheritance", "Modules", "Closures"], answer: "Prototypal Inheritance" },
      { id: "js_h4", question: "What is the main event loop mechanism in JS?", options: ["Pushes calls to stack, runs queue after stack is empty", "Executes everything in background threads", "Runs tasks asynchronously in parallel cores", "Compiles code dynamically on user inputs"], answer: "Pushes calls to stack, runs queue after stack is empty" },
      { id: "js_h5", question: "What does the 'bind' method do to a function?", options: ["Executes function immediately with a bound context", "Returns a new function with bound 'this' context", "Converts function to a string", "Deletes function references"], answer: "Returns a new function with bound 'this' context" },
      { id: "js_h6", question: "What is the purpose of WeakMap in memory management?", options: ["Allows keys to be garbage collected if not referenced elsewhere", "Faster lookup speeds", "Keeps static keys only", "Prevents duplicate entries"], answer: "Allows keys to be garbage collected if not referenced elsewhere" },
      { id: "js_h7", question: "What does 'use strict' accomplish at file scope?", options: ["Forces strict types", "Enables secure sandboxes", "Eliminates silent JavaScript errors by throwing exceptions", "Disables dynamic variables"], answer: "Eliminates silent JavaScript errors by throwing exceptions" }
    ]
  },
  react: {
    name: "React",
    icon: "⚛️",
    description: "Component-based, open-source JavaScript library for building single-page application user interfaces.",
    easy: [
      { id: "react_e1", question: "What is React?", options: ["A library for styling web pages", "A JavaScript library for building UI components", "A server runtime", "A database server"], answer: "A JavaScript library for building UI components" },
      { id: "react_e2", question: "Which command is used to run React locally in Vite?", options: ["npm start", "npm run dev", "npm build", "vite dev"], answer: "npm run dev" },
      { id: "react_e3", question: "How do you pass data down to components in React?", options: ["Using State", "Using Props", "Using Link", "Using Fetch"], answer: "Using Props" },
      { id: "react_e4", question: "Which hook is used to maintain local state in a functional component?", options: ["useEffect", "useContext", "useState", "useRef"], answer: "useState" },
      { id: "react_e5", question: "What is JSX?", options: ["JavaScript Extension XML syntax", "Java Syntax Compiler", "JSON index file", "Styling framework"], answer: "JavaScript Extension XML syntax" },
      { id: "react_e6", question: "How do you write inline styles in React?", options: ["style='color: red'", "style={{ color: 'red' }}", "styles={{ red }}", "style={red}"], answer: "style={{ color: 'red' }}" },
      { id: "react_e7", question: "What is the entry node name by default in a React index.html?", options: ["app", "main", "root", "container"], answer: "root" }
    ],
    medium: [
      { id: "react_m1", question: "What is the purpose of the 'key' prop in React lists?", options: ["Encrypts item data", "Identifies which items have changed, been added, or removed", "Hooks up item styles", "Passes indices to parameters"], answer: "Identifies which items have changed, been added, or removed" },
      { id: "react_m2", question: "When does the cleanup function of useEffect run?", options: ["Immediately when component renders", "Before the component unmounts and before running effect next time", "After every interval timer", "Only on compilation error"], answer: "Before the component unmounts and before running effect next time" },
      { id: "react_m3", question: "What is the difference between useState and useRef?", options: ["useState triggers re-render on value change; useRef does not", "useRef triggers re-render; useState does not", "useState is mutable; useRef is immutable", "They are identical"], answer: "useState triggers re-render on value change; useRef does not" },
      { id: "react_m4", question: "What is React.memo used for?", options: ["Caches data fetch queries", "Memoizes functional components to prevent unnecessary re-renders on prop changes", "Memoizes calculations inside functions", "Creates reducer states"], answer: "Memoizes functional components to prevent unnecessary re-renders on prop changes" },
      { id: "react_m5", question: "How do you handle forms in React typically?", options: ["Controlled components utilizing local state", "Uncontrolled components reading DOM directly", "Ref properties on window", "Both Controlled components and Uncontrolled components"], answer: "Both Controlled components and Uncontrolled components" },
      { id: "react_m6", question: "What is a custom hook in React?", options: ["A function starting with 'use' that calls other hooks", "A lifecycle listener", "A class template override", "A wrapper around window properties"], answer: "A function starting with 'use' that calls other hooks" },
      { id: "react_m7", question: "Which hook is used to optimize expensive CPU calculations?", options: ["useMemo", "useCallback", "useState", "useRef"], answer: "useMemo" }
    ],
    hard: [
      { id: "react_h1", question: "What does React Fiber accomplish?", options: ["Compiles React code to Native assembly", "Re-implementation of React's core reconciliation algorithm with incremental rendering support", "Creates serverless functions", "Increases image loading speeds"], answer: "Re-implementation of React's core reconciliation algorithm with incremental rendering support" },
      { id: "react_h2", question: "What is the difference between 'useCallback' and 'useMemo'?", options: ["useCallback caches function reference; useMemo caches function return value", "useMemo caches function reference; useCallback caches return value", "useCallback is for lists; useMemo is for calculations", "There is no difference"], answer: "useCallback caches function reference; useMemo caches function return value" },
      { id: "react_h3", question: "How does React handle event delegation behind the scenes?", options: ["Attaches event listeners to every single DOM node", "Delegates events to a single root element (document / root container)", "Delegates events directly to system kernels", "Uses Web Worker threads for inputs"], answer: "Delegates events to a single root element (document / root container)" },
      { id: "react_h4", question: "What is the correct syntax for declaring a React Portal?", options: ["ReactDOM.createPortal(child, container)", "React.portal(child, container)", "createPortal(container, child)", "ReactDOM.render(child, container)"], answer: "ReactDOM.createPortal(child, container)" },
      { id: "react_h5", question: "What is a major limitation of React Server Components (RSC)?", options: ["They cannot import CSS", "They cannot use state hooks (useState) or client listeners", "They load slower", "They only run on Node 10"], answer: "They cannot use state hooks (useState) or client listeners" },
      { id: "react_h6", question: "How does React's virtual DOM reconciliation decide if it should recreate a node?", options: ["By diffing element type and key", "By comparing element memory size", "By scanning text strings", "By calculating parent margins"], answer: "By diffing element type and key" },
      { id: "react_h7", question: "What is the purpose of 'useImperativeHandle' hook?", options: ["Forces state rendering on components", "Customizes the instance value exposed to parent refs", "Enables class methods in functional scripts", "Blocks updates to properties"], answer: "Customizes the instance value exposed to parent refs" }
    ]
  },
  sql: {
    name: "SQL",
    icon: "📊",
    description: "Structured Query Language used to manage relational databases and run schema queries.",
    easy: [
      { id: "sql_e1", question: "What does SQL stand for?", options: ["Structured Query Language", "Strong Question Language", "Structured Question Layout", "System Query Language"], answer: "Structured Query Language" },
      { id: "sql_e2", question: "Which SQL statement is used to extract data from a database?", options: ["EXTRACT", "SELECT", "GET", "OPEN"], answer: "SELECT" },
      { id: "sql_e3", question: "Which SQL statement is used to update data in a database?", options: ["SAVE", "UPDATE", "MODIFY", "ALTER"], answer: "UPDATE" },
      { id: "sql_e4", question: "Which SQL statement is used to delete data from a database?", options: ["REMOVE", "COLLAPSE", "DELETE", "DROP"], answer: "DELETE" },
      { id: "sql_e5", question: "Which SQL statement is used to insert new data in a database?", options: ["ADD RECORD", "INSERT INTO", "ADD NEW", "CREATE"], answer: "INSERT INTO" },
      { id: "sql_e6", question: "How do you select all columns from a table named 'Users'?", options: ["SELECT * FROM Users", "SELECT [all] FROM Users", "SELECT Users", "GET * FROM Users"], answer: "SELECT * FROM Users" },
      { id: "sql_e7", question: "Which SQL clause is used to filter records?", options: ["HAVING", "WHERE", "GROUP BY", "ORDER BY"], answer: "WHERE" }
    ],
    medium: [
      { id: "sql_m1", question: "What is the difference between UNION and UNION ALL?", options: ["UNION removes duplicates; UNION ALL keeps duplicates", "UNION ALL removes duplicates; UNION keeps duplicates", "UNION is for strings; UNION ALL is for integers", "They are identical in performance"], answer: "UNION removes duplicates; UNION ALL keeps duplicates" },
      { id: "sql_m2", question: "Which operator is used to search for a specified pattern in a column?", options: ["GET", "LIKE", "SEARCH", "PATTERN"], answer: "LIKE" },
      { id: "sql_m3", question: "Which join returns all records when there is a match in either left or right table?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], answer: "FULL OUTER JOIN" },
      { id: "sql_m4", question: "What does the GROUP BY clause do?", options: ["Orders records alphabetically", "Groups rows that have the same values into summary rows", "Filters matching columns", "Creates database indexes"], answer: "Groups rows that have the same values into summary rows" },
      { id: "sql_m5", question: "What is a Primary Key?", options: ["A key to encrypt the database", "A unique identifier for each record in a table", "A pointer referencing another table key", "A master system configuration parameter"], answer: "A unique identifier for each record in a table" },
      { id: "sql_m6", question: "Which function returns the number of rows in a table query?", options: ["SUM()", "COUNT()", "NUMBER()", "ROWS()"], answer: "COUNT()" },
      { id: "sql_m7", question: "How do you sort the results of a SELECT query in descending order?", options: ["SORT BY DESC", "ORDER BY DESC", "ORDER DESC", "SORT DESC"], answer: "ORDER BY DESC" }
    ],
    hard: [
      { id: "sql_h1", question: "What is the difference between WHERE and HAVING clauses?", options: ["WHERE filters rows before grouping; HAVING filters groups after GROUP BY", "HAVING filters rows before grouping; WHERE filters groups", "WHERE is for SELECT; HAVING is for INSERT", "There is no difference"], answer: "WHERE filters rows before grouping; HAVING filters groups after GROUP BY" },
      { id: "sql_h2", question: "What is a 'correlated subquery' in SQL?", options: ["A query running in parallel threads", "A subquery that uses values from the outer query", "A subquery containing joins only", "A cached indexing procedure"], answer: "A subquery that uses values from the outer query" },
      { id: "sql_h3", question: "Which normal form requires the elimination of transitive dependencies?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: "3NF" },
      { id: "sql_h4", question: "What does the SQL command 'TRUNCATE TABLE' do?", options: ["Deletes table schema and records", "Deletes all records from a table quickly without logging individual row deletes", "Reduces array dimensions", "Compresses file buffers"], answer: "Deletes all records from a table quickly without logging individual row deletes" },
      { id: "sql_h5", question: "What is an index in a database and what is its drawback?", options: ["Improves read speeds; slows down write speeds", "Improves write speeds; slows read speeds", "Secures tables; reduces capacity", "Limits records; uses memory"], answer: "Improves read speeds; slows down write speeds" },
      { id: "sql_h6", question: "Which transaction isolation level prevents dirty reads but allows non-repeatable reads?", options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"], answer: "Read Committed" },
      { id: "sql_h7", question: "What is a 'foreign key' constraint used for?", options: ["To define encryption parameters", "To secure remote database ports", "To prevent actions that would destroy links between tables", "To validate user inputs"], answer: "To prevent actions that would destroy links between tables" }
    ]
  },
  dbms: {
    name: "DBMS",
    icon: "🗄️",
    description: "Database Management Systems. Concepts of storage engines, normalizations, schema patterns, and transaction locks.",
    easy: [
      { id: "dbms_e1", question: "What does DBMS stand for?", options: ["Database Management System", "Database Memory Store", "Double Byte Management Schema", "Data Bureau Management Software"], answer: "Database Management System" },
      { id: "dbms_e2", question: "Which of the following is a Relational DBMS?", options: ["MySQL", "MongoDB", "Redis", "Cassandra"], answer: "MySQL" },
      { id: "dbms_e3", question: "What is a collection of related data called?", options: ["Schema", "Database", "Table", "Query"], answer: "Database" },
      { id: "dbms_e4", question: "What is a row in a database table also called?", options: ["Attribute", "Field", "Tuple", "Relation"], answer: "Tuple" },
      { id: "dbms_e5", question: "What is a column in a database table also called?", options: ["Attribute", "Tuple", "Record", "Schema"], answer: "Attribute" },
      { id: "dbms_e6", question: "Which type of key uniquely identifies a record in a table?", options: ["Foreign Key", "Primary Key", "Composite Key", "Candidate Key"], answer: "Primary Key" },
      { id: "dbms_e7", question: "What language is used to define database structures?", options: ["DML", "DDL", "DCL", "TCL"], answer: "DDL" }
    ],
    medium: [
      { id: "dbms_m1", question: "What are the ACID properties in database transactions?", options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Indexing, Deletion", "Algorithm, Cycle, Integration, Deployment", "Authentication, Cryptography, Integrity, Decryption"], answer: "Atomicity, Consistency, Isolation, Durability" },
      { id: "dbms_m2", question: "What is the purpose of database normalization?", options: ["To secure databases", "To minimize redundancy and dependency", "To speed up write operations", "To merge multiple servers"], answer: "To minimize redundancy and dependency" },
      { id: "dbms_m3", question: "What does 'Atomicity' mean in transactions?", options: ["Locks data variables", "Ensures transaction is all-or-nothing", "Saves data on disk", "Resolves memory limits"], answer: "Ensures transaction is all-or-nothing" },
      { id: "dbms_m4", question: "Which DBMS level is closest to the physical storage?", options: ["Conceptual level", "External level", "Physical / Internal level", "View level"], answer: "Physical / Internal level" },
      { id: "dbms_m5", question: "What is a 'deadlock' in database transactions?", options: ["A corrupted index", "A state where two transactions wait for locks held by each other", "A server system shut down", "A connection loss"], answer: "A state where two transactions wait for locks held by each other" },
      { id: "dbms_m6", question: "What is the difference between DBMS and RDBMS?", options: ["DBMS is for relations; RDBMS is for files", "RDBMS supports relationships and constraints between tables; DBMS organizes data as files", "DBMS supports XML; RDBMS does not", "They are exactly identical"], answer: "RDBMS supports relationships and constraints between tables; DBMS organizes data as files" },
      { id: "dbms_m7", question: "Which key is a combination of columns that uniquely identifies a row?", options: ["Primary Key", "Composite Key", "Alternate Key", "Foreign Key"], answer: "Composite Key" }
    ],
    hard: [
      { id: "dbms_h1", question: "What is the main purpose of 2-Phase Locking (2PL) protocol?", options: ["To speed up transactions", "To ensure serializability of transactions", "To resolve server replication delay", "To compress index tables"], answer: "To ensure serializability of transactions" },
      { id: "dbms_h2", question: "Which normal form is stronger than 3NF and handles overlapping candidate keys?", options: ["2NF", "BCNF (Boyce-Codd NF)", "4NF", "5NF"], answer: "BCNF (Boyce-Codd NF)" },
      { id: "dbms_h3", question: "What is 'durability' in ACID transactions?", options: ["Memory limits are flexible", "Changes are persistent once transaction commits, even on system crashes", "Transactions run concurrently", "Transactions are isolated"], answer: "Changes are persistent once transaction commits, even on system crashes" },
      { id: "dbms_h4", question: "What is a 'log-structured merge-tree' (LSM tree) commonly used for in DBMS?", options: ["Managing schema updates", "High-throughput write storage engines", "Replicating data packets", "Validating passwords"], answer: "High-throughput write storage engines" },
      { id: "dbms_h5", question: "What is the difference between optimistic and pessimistic concurrency control?", options: ["Optimistic locks data before changes; Pessimistic checks conflict on commit", "Pessimistic locks data before changes; Optimistic checks conflict on commit", "Optimistic is for single queries; Pessimistic is for multiple tables", "Optimistic is faster on write conflicts"], answer: "Pessimistic locks data before changes; Optimistic checks conflict on commit" },
      { id: "dbms_h6", question: "What is the function of a 'check constraint' in SQL?", options: ["Checks database connection", "Ensures values in a column meet a specific condition", "Validates index memory size", "Logs user actions"], answer: "Ensures values in a column meet a specific condition" },
      { id: "dbms_h7", question: "What is a 'Write-Ahead Log' (WAL)?", options: ["Logs user commands before compilation", "Writes data changes to log file before applying to database pages", "Handles page rendering logs", "Records browser sessions"], answer: "Writes data changes to log file before applying to database pages" }
    ]
  },
  operating_system: {
    name: "Operating System",
    icon: "💻",
    description: "System software managing hardware resources, memory distribution, thread planning, and user interfaces.",
    easy: [
      { id: "os_e1", question: "What is the core component of an Operating System?", options: ["Shell", "Kernel", "Compiler", "Driver"], answer: "Kernel" },
      { id: "os_e2", question: "Which of the following is an open-source Operating System?", options: ["Windows", "macOS", "Linux", "iOS"], answer: "Linux" },
      { id: "os_e3", question: "What is a 'process' in OS?", options: ["A program in execution", "A hardware component", "A compiler utility", "A file structure"], answer: "A program in execution" },
      { id: "os_e4", question: "What is the main purpose of virtual memory?", options: ["To speed up network interfaces", "To extend physical RAM using hard disk space", "To secure file systems", "To partition hard drives"], answer: "To extend physical RAM using hard disk space" },
      { id: "os_e5", question: "What does GUI stand for?", options: ["Graphical User Interface", "Global User Index", "General Utility Interface", "Group User Identity"], answer: "Graphical User Interface" },
      { id: "os_e6", question: "Which command lists files in a Linux directory?", options: ["dir", "ls", "cd", "list"], answer: "ls" },
      { id: "os_e7", question: "What is a 'thread' in OS?", options: ["A physical wire", "Smallest unit of execution within a process", "A network connection", "An array data structure"], answer: "Smallest unit of execution within a process" }
    ],
    medium: [
      { id: "os_m1", question: "What is the difference between paging and segmentation?", options: ["Paging uses variable-sized blocks; Segmentation uses fixed-size blocks", "Paging uses fixed-size blocks; Segmentation uses variable-sized blocks based on logical division", "Paging is physical; Segmentation is virtual only", "They are identical"], answer: "Paging uses fixed-size blocks; Segmentation uses variable-sized blocks based on logical division" },
      { id: "os_m2", question: "What is a 'context switch'?", options: ["Changing keyboard layout", "Saving state of an active process and loading state of a new process on CPU", "Routing data packets", "Compiling class headers"], answer: "Saving state of an active process and loading state of a new process on CPU" },
      { id: "os_m3", question: "What is 'thrashing' in virtual memory systems?", options: ["Running multiple games", "Excessive paging activity leading to low CPU throughput", "Hard disk physical damage", "Clearing cache files"], answer: "Excessive paging activity leading to low CPU throughput" },
      { id: "os_m4", question: "Which scheduling algorithm assigns CPU to processes in order of arrival?", options: ["Shortest Job First (SJF)", "First-Come First-Served (FCFS)", "Round Robin (RR)", "Priority Scheduling"], answer: "First-Come First-Served (FCFS)" },
      { id: "os_m5", question: "What is a 'mutex' (mutual exclusion)?", options: ["A network socket", "A locking mechanism used to synchronize access to shared resources", "A compiler error warning", "A system diagnostic widget"], answer: "A locking mechanism used to synchronize access to shared resources" },
      { id: "os_m6", question: "What are the four necessary conditions for deadlock in OS?", options: ["Mutual exclusion, Hold & Wait, No Preemption, Circular Wait", "Paging, Segmentation, Context switch, Allocation", "Execution, Compiling, Assembly, Linking", "None"], answer: "Mutual exclusion, Hold & Wait, No Preemption, Circular Wait" },
      { id: "os_m7", question: "What is a 'semaphore'?", options: ["A storage unit", "An integer variable used to solve critical section problem in process synchronization", "A thread identifier", "A hardware motherboard slot"], answer: "An integer variable used to solve critical section problem in process synchronization" }
    ],
    hard: [
      { id: "os_h1", question: "What is the purpose of the Translation Lookaside Buffer (TLB)?", options: ["Translates code to assembly", "Casts numbers to decimals", "Caches virtual-to-physical address translations for faster memory access", "Buffers graphics rendering data"], answer: "Caches virtual-to-physical address translations for faster memory access" },
      { id: "os_h2", question: "How does the 'Belady's Anomaly' affect FIFO page replacement?", options: ["More page frames leads to fewer page faults", "More page frames leads to more page faults under certain sequences", "Fewer page frames leads to zero faults", "It has no effect on page replacement"], answer: "More page frames leads to more page faults under certain sequences" },
      { id: "os_h3", question: "What is the difference between a monolithic kernel and a microkernel?", options: ["Monolithic runs all OS services in kernel space; Microkernel runs minimum services in kernel space and others in user space", "Microkernel is larger and runs faster", "Monolithic is for mobile phones only", "They are identical structurally"], answer: "Monolithic runs all OS services in kernel space; Microkernel runs minimum services in kernel space and others in user space" },
      { id: "os_h4", question: "What is a 'race condition'?", options: ["Threads running on high clock speeds", "A situation where output depends on sequence or timing of uncontrollable thread events", "Schedules processes concurrently", "None"], answer: "A situation where output depends on sequence or timing of uncontrollable thread events" },
      { id: "os_h5", question: "Which mechanism allows direct transfer of data between I/O device and memory without CPU intervention?", options: ["Context Switch", "Direct Memory Access (DMA)", "System Call Interrupt", "Paging"], answer: "Direct Memory Access (DMA)" },
      { id: "os_h6", question: "What is a 'zombie process' in Linux?", options: ["A background daemon process", "A process that has completed execution but still has entry in process table", "A process running infinite loops", "A system crash log"], answer: "A process that has completed execution but still has entry in process table" },
      { id: "os_h7", question: "What does the 'fork()' system call return to the parent process on success?", options: ["0", "-1", "PID of the newly created child process", "1"], answer: "PID of the newly created child process" }
    ]
  },
  computer_networks: {
    name: "Computer Networks",
    icon: "🌐",
    description: "Digital telecommunications networks allowing nodes to share resources via protocols like TCP/IP.",
    easy: [
      { id: "cn_e1", question: "What does IP stand for in network terminology?", options: ["Internet Protocol", "Internal Program", "Internet Portal", "Intranet Platform"], answer: "Internet Protocol" },
      { id: "cn_e2", question: "How many layers are there in the OSI Model?", options: ["4", "5", "7", "9"], answer: "7" },
      { id: "cn_e3", question: "Which device is used to route data packets across different networks?", options: ["Switch", "Hub", "Router", "Bridge"], answer: "Router" },
      { id: "cn_e4", question: "What is the port number for HTTP by default?", options: ["21", "80", "443", "8080"], answer: "80" },
      { id: "cn_e5", question: "What is the port number for HTTPS by default?", options: ["80", "22", "443", "8080"], answer: "443" },
      { id: "cn_e6", question: "Which layer of OSI model is responsible for routing?", options: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"], answer: "Network Layer" },
      { id: "cn_e7", question: "What does DNS stand for?", options: ["Domain Name System", "Dynamic Network Service", "Digital Name Server", "Domain Network Security"], answer: "Domain Name System" }
    ],
    medium: [
      { id: "cn_m1", question: "What is the difference between TCP and UDP?", options: ["TCP is connectionless and fast; UDP is connection-oriented and reliable", "TCP is connection-oriented and reliable; UDP is connectionless and fast", "TCP is for local networks; UDP is for internet", "There is no functional difference"], answer: "TCP is connection-oriented and reliable; UDP is connectionless and fast" },
      { id: "cn_m2", question: "What is the length of an IPv4 address?", options: ["16 bits", "32 bits", "64 bits", "128 bits"], answer: "32 bits" },
      { id: "cn_m3", question: "What is the length of an IPv6 address?", options: ["32 bits", "64 bits", "128 bits", "256 bits"], answer: "128 bits" },
      { id: "cn_m4", question: "Which layer of TCP/IP model corresponds to the physical & data link layers of OSI?", options: ["Network Interface / Link Layer", "Internet Layer", "Transport Layer", "Application Layer"], answer: "Network Interface / Link Layer" },
      { id: "cn_m5", question: "What is a MAC address?", options: ["A computer serial number", "A physical address assigned to network interface card (NIC)", "An internet location routing ID", "A cryptographic key"], answer: "A physical address assigned to network interface card (NIC)" },
      { id: "cn_m6", question: "What is 'subnetting'?", options: ["Dividing a network into smaller sub-networks", "Connecting different routers", "Adding security protocols", "Slowing down speed"], answer: "Dividing a network into smaller sub-networks" },
      { id: "cn_m7", question: "Which protocol is used to dynamically assign IP addresses to devices?", options: ["DNS", "DHCP", "FTP", "SMTP"], answer: "DHCP" }
    ],
    hard: [
      { id: "cn_h1", question: "What is the TCP 3-way handshake sequence?", options: ["SYN -> SYN-ACK -> ACK", "ACK -> SYN -> SYN-ACK", "SYN -> ACK -> FIN", "SYN-ACK -> ACK -> SYN"], answer: "SYN -> SYN-ACK -> ACK" },
      { id: "cn_h2", question: "How does the 'Slow Start' algorithm behave in TCP congestion control?", options: ["Increases congestion window linearly", "Increases congestion window exponentially on receiving ACKs until threshold", "Slows down packet delivery on server conflicts", "Halves window size immediately"], answer: "Increases congestion window exponentially on receiving ACKs until threshold" },
      { id: "cn_h3", question: "What is the purpose of CIDR notation in routing?", options: ["Encrypts IP packages", "Represents IP address and routing prefix mask size", "Validates DNS tables", "Allocates ports"], answer: "Represents IP address and routing prefix mask size" },
      { id: "cn_h4", question: "Which protocol resolves IP addresses to physical MAC addresses?", options: ["DNS", "ARP", "DHCP", "ICMP"], answer: "ARP" },
      { id: "cn_h5", question: "What is 'BGP' (Border Gateway Protocol) used for?", options: ["Connecting computers locally", "Routing packets between different autonomous systems on the Internet", "Sending emails securely", "Caching dynamic web pages"], answer: "Routing packets between different autonomous systems on the Internet" },
      { id: "cn_h6", question: "What does the TTL (Time to Live) field in an IP header prevent?", options: ["Slow server downloads", "Infinite routing loops of packets", "Packet fragmentation", "Security breaches"], answer: "Infinite routing loops of packets" },
      { id: "cn_h7", question: "Which algorithm is used by Link State routing protocols like OSPF?", options: ["Dijkstra's Algorithm", "Bellman-Ford Algorithm", "Kruskal's Algorithm", "Floyd-Warshall Algorithm"], answer: "Dijkstra's Algorithm" }
    ]
  },
  oop: {
    name: "OOP",
    icon: "🧱",
    description: "Object-Oriented Programming principles including Encapsulation, Polymorphism, Inheritance, and Abstraction.",
    easy: [
      { id: "oop_e1", question: "What are the four pillars of OOP?", options: ["Compilation, Assembly, Linking, Execution", "Encapsulation, Polymorphism, Inheritance, Abstraction", "Classes, Objects, Methods, Variables", "Arrays, Lists, Stacks, Queues"], answer: "Encapsulation, Polymorphism, Inheritance, Abstraction" },
      { id: "oop_e2", question: "What is an 'instance' of a class?", options: ["A method", "An object", "A constructor", "A static member"], answer: "An object" },
      { id: "oop_e3", question: "Which keyword is used to create an object from a class?", options: ["create", "new", "init", "make"], answer: "new" },
      { id: "oop_e4", question: "What is a 'constructor'?", options: ["A tool to compile code", "A special method used to initialize objects", "A destroyer of unused objects", "A sub-class of interface"], answer: "A special method used to initialize objects" },
      { id: "oop_e5", question: "Which pillar binds data and functions together into a single unit?", options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"], answer: "Encapsulation" },
      { id: "oop_e6", question: "Which pillar allows a child class to inherit traits from parent class?", options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"], answer: "Inheritance" },
      { id: "oop_e7", question: "What is an abstract class?", options: ["A class that cannot be instantiated", "A class with no code", "A class in a library", "A final class"], answer: "A class that cannot be instantiated" }
    ],
    medium: [
      { id: "oop_m1", question: "What is the difference between compile-time and runtime polymorphism?", options: ["Method overloading is compile-time; Method overriding is runtime", "Method overriding is compile-time; Method overloading is runtime", "They are identical in OOP", "Compile-time works on variables; Runtime works on structures"], answer: "Method overloading is compile-time; Method overriding is runtime" },
      { id: "oop_m2", question: "Which OOP concept hides internal execution details and displays only essential interfaces?", options: ["Encapsulation", "Abstraction", "Polymorphism", "Inheritance"], answer: "Abstraction" },
      { id: "oop_m3", question: "What is the difference between a class and an interface?", options: ["Classes hold code; Interfaces define signatures only", "Classes cannot be instantiated; Interfaces can", "Interfaces hold variables; Classes hold methods only", "There is no structural difference"], answer: "Classes hold code; Interfaces define signatures only" },
      { id: "oop_m4", question: "What is method overloading?", options: ["Writing same method name with different parameters in same class", "Overriding parent methods in child classes", "Deleting class methods", "Writing infinite loops in methods"], answer: "Writing same method name with different parameters in same class" },
      { id: "oop_m5", question: "What is method overriding?", options: ["Providing a specific implementation of a parent class method in child class", "Writing multiple methods with same parameters", "Overloading constructors", "Calling super() recursively"], answer: "Providing a specific implementation of a parent class method in child class" },
      { id: "oop_m6", question: "What is a copy constructor?", options: ["Constructs a clone of class schema", "Initializes an object using another object of the same class", "Copies code files on disk", "A static builder"], answer: "Initializes an object using another object of the same class" },
      { id: "oop_m7", question: "What is encapsulation achieved by in code?", options: ["Classes and private variables with public getters/setters", "Functions and local parameters", "Static arrays", "Pointer arithmetic"], answer: "Classes and private variables with public getters/setters" }
    ],
    hard: [
      { id: "oop_h1", question: "What is the difference between Composition and Aggregation?", options: ["Composition is a strong 'part-of' relationship (child cannot exist without parent); Aggregation is weak", "Aggregation is strong; Composition is weak", "They are identical in design patterns", "Aggregation uses private inheritance; Composition uses public"], answer: "Composition is a strong 'part-of' relationship (child cannot exist without parent); Aggregation is weak" },
      { id: "oop_h2", question: "What does the Liskov Substitution Principle (LSP) state?", options: ["Derived classes must be substitutable for their base classes without breaking correctness", "Interfaces should be minimal", "Classes should have single responsibility", "Dependency injection should be preferred"], answer: "Derived classes must be substitutable for their base classes without breaking correctness" },
      { id: "oop_h3", question: "What is a 'virtual destructor' used for in OOP?", options: ["Speeds up object collection", "Ensures correct destruction order of derived objects when deleted via base pointer", "Resets object memory", "Blocks subclasses from deleting structures"], answer: "Ensures correct destruction order of derived objects when deleted via base pointer" },
      { id: "oop_h4", question: "What is the difference between multiple inheritance and multi-level inheritance?", options: ["Multiple inherits from multiple parents; Multi-level inherits sequentially (grandparent -> parent -> child)", "Multi-level inherits from multiple parents; Multiple inherits sequentially", "Multiple is supported in Java; Multi-level is not", "There is no structural difference"], answer: "Multiple inherits from multiple parents; Multi-level inherits sequentially (grandparent -> parent -> child)" },
      { id: "oop_h5", question: "What is a 'pure virtual function' in C++?", options: ["A function with zero body declared with '= 0'", "A function with inline code only", "A friend class method", "A function returning void"], answer: "A function with zero body declared with '= 0'" },
      { id: "oop_h6", question: "What is the difference between coupling and cohesion?", options: ["Coupling is interdependence between modules; Cohesion is strength of focus within a module", "Cohesion is interdependence; Coupling is strength of focus", "Coupling must be high; Cohesion must be low", "None"], answer: "Coupling is interdependence between modules; Cohesion is strength of focus within a module" },
      { id: "oop_h7", question: "What is the role of Dependency Inversion Principle (DIP)?", options: ["High-level modules should not depend on low-level modules; both should depend on abstractions", "Derived classes should overwrite base variables", "Functions should call other modules synchronously", "Interfaces must be private"], answer: "High-level modules should not depend on low-level modules; both should depend on abstractions" }
    ]
  },
  dsa: {
    name: "DSA",
    icon: "📈",
    description: "Data Structures & Algorithms. Analysis of stacks, queues, trees, sorting, searching, and complexity bounds.",
    easy: [
      { id: "dsa_e1", question: "What is the time complexity of searching in a balanced Binary Search Tree (BST)?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(log n)" },
      { id: "dsa_e2", question: "Which data structure operates on a Last In First Out (LIFO) basis?", options: ["Queue", "Stack", "Linked List", "Heap"], answer: "Stack" },
      { id: "dsa_e3", question: "Which data structure operates on a First In First Out (FIFO) basis?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
      { id: "dsa_e4", question: "What is the time complexity of accessing an element in an array by index?", options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], answer: "O(1)" },
      { id: "dsa_e5", question: "Which sorting algorithm has the best average-case performance of O(n log n)?", options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], answer: "Merge Sort" },
      { id: "dsa_e6", question: "How do you check if a linked list contains a cycle?", options: ["Floyd's Cycle-Finding Algorithm (Two Pointers)", "Binary Search", "Depth First Search", "Breadth First Search"], answer: "Floyd's Cycle-Finding Algorithm (Two Pointers)" },
      { id: "dsa_e7", question: "What is the height of an empty tree typically defined as?", options: ["-1", "0", "1", "Undefined"], answer: "-1" }
    ],
    medium: [
      { id: "dsa_m1", question: "What is the worst-case time complexity of Quick Sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"], answer: "O(n^2)" },
      { id: "dsa_m2", question: "What is a hash collision?", options: ["Two keys hashing to the same index", "A memory leak in arrays", "An infinite loop in heap allocation", "A stack overflow in recursion"], answer: "Two keys hashing to the same index" },
      { id: "dsa_m3", question: "Which traversal of a Binary Search Tree (BST) yields elements in sorted order?", options: ["Pre-order", "In-order", "Post-order", "Level-order"], answer: "In-order" },
      { id: "dsa_m4", question: "What is the difference between a Min-Heap and Max-Heap?", options: ["Min-Heap parent is smaller than children; Max-Heap parent is larger", "Max-Heap parent is smaller than children; Min-Heap parent is larger", "Min-Heap is balanced; Max-Heap is not", "None"], answer: "Min-Heap parent is smaller than children; Max-Heap parent is larger" },
      { id: "dsa_m5", question: "Which graph algorithm finds the shortest path from a single source node to all other nodes?", options: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Floyd-Warshall", "Prim's Algorithm"], answer: "Dijkstra's Algorithm" },
      { id: "dsa_m6", question: "What is the time complexity of inserting a node in a Red-Black Tree?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(log n)" },
      { id: "dsa_m7", question: "Which data structure is best suited for implementing a Breadth-First Search (BFS) on a graph?", options: ["Stack", "Queue", "Priority Queue", "Hash Map"], answer: "Queue" }
    ],
    hard: [
      { id: "dsa_h1", question: "What is the difference between Kruskal's and Prim's algorithms for Minimum Spanning Trees?", options: ["Kruskal's is edge-based; Prim's is vertex-based", "Prim's is edge-based; Kruskal's is vertex-based", "Kruskal's is faster on dense graphs", "Prim's uses stack data structure"], answer: "Kruskal's is edge-based; Prim's is vertex-based" },
      { id: "dsa_h2", question: "What is the worst-case space complexity of Depth-First Search (DFS) on a graph?", options: ["O(1)", "O(V) where V is vertices", "O(E) where E is edges", "O(V + E)"], answer: "O(V) where V is vertices" },
      { id: "dsa_h3", question: "Which algorithm solves the All-Pairs Shortest Path problem?", options: ["Dijkstra's", "Bellman-Ford", "Floyd-Warshall", "A* Search"], answer: "Floyd-Warshall" },
      { id: "dsa_h4", question: "What is the balance factor of an AVL tree node?", options: ["Difference in height between left and right subtrees (must be -1, 0, or 1)", "Number of parent nodes", "Memory allocation size", "Height of root"], answer: "Difference in height between left and right subtrees (must be -1, 0, or 1)" },
      { id: "dsa_h5", question: "What is the time complexity of building a heap from an array of size n?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(n)" },
      { id: "dsa_h6", question: "Which pattern matches characters in strings efficiently using failure functions?", options: ["Knuth-Morris-Pratt (KMP) Algorithm", "Rabin-Karp Algorithm", "Boyer-Moore Algorithm", "Aho-Corasick Algorithm"], answer: "Knuth-Morris-Pratt (KMP) Algorithm" },
      { id: "dsa_h7", question: "What is a 'trie' data type used for?", options: ["Storing numerical indexes", "Fast retrieval of keys, typically strings (Prefix Tree)", "Compressing graph vertices", "Resolving stack limits"], answer: "Fast retrieval of keys, typically strings (Prefix Tree)" }
    ]
  },
  aptitude: {
    name: "Aptitude",
    icon: "🧮",
    description: "Quantitative and mathematical problem solving including ratios, work calculations, averages, and percentages.",
    easy: [
      { id: "apt_e1", question: "If a shirt costs $20 and is on sale for 20% off, what is the sale price?", options: ["$15", "$16", "$17", "$18"], answer: "$16" },
      { id: "apt_e2", question: "What is the average of first five prime numbers?", options: ["5.6", "5.4", "5.8", "6.2"], answer: "5.6" },
      { id: "apt_e3", question: "A train running at 72 km/h crosses a pole in 9 seconds. What is the length of the train?", options: ["150 m", "180 m", "200 m", "220 m"], answer: "180 m" },
      { id: "apt_e4", question: "Find the value of x if 3x + 7 = 22.", options: ["3", "4", "5", "6"], answer: "5" },
      { id: "apt_e5", question: "If the ratio of two numbers is 3:5 and their sum is 80, what is the larger number?", options: ["30", "40", "50", "60"], answer: "50" },
      { id: "apt_e6", question: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: "30" },
      { id: "apt_e7", question: "A person buys an item for $100 and sells it for $120. What is the profit percentage?", options: ["10%", "15%", "20%", "25%"], answer: "20%" }
    ],
    medium: [
      { id: "apt_m1", question: "A and B can complete a work in 10 and 15 days respectively. In how many days can they complete it working together?", options: ["5 days", "6 days", "8 days", "9 days"], answer: "6 days" },
      { id: "apt_m2", question: "At what rate of simple interest will a sum of money double in 8 years?", options: ["10%", "12.5%", "15%", "16.67%"], answer: "12.5%" },
      { id: "apt_m3", question: "The population of a town increases by 10% annually. If present population is 10,000, what will it be after 2 years?", options: ["11,000", "12,000", "12,100", "13,000"], answer: "12,100" },
      { id: "apt_m4", question: "A sum of money compounded annually becomes $1331 in 3 years at 10% rate. What is the principal sum?", options: ["$1000", "$1100", "$1200", "$900"], answer: "$1000" },
      { id: "apt_m5", question: "In a class of 40 students, 60% are boys. How many girls are there in the class?", options: ["12", "16", "20", "24"], answer: "16" },
      { id: "apt_m6", question: "A car covers a distance of 300 km in 5 hours. What is its speed in meters per second?", options: ["15.67 m/s", "16.67 m/s", "17.67 m/s", "18.67 m/s"], answer: "16.67 m/s" },
      { id: "apt_m7", question: "What is the probability of getting an even number on rolling a fair six-sided die?", options: ["1/6", "1/3", "1/2", "2/3"], answer: "1/2" }
    ],
    hard: [
      { id: "apt_h1", question: "Three pipes A, B, and C can fill a tank in 6 hours. After working together for 2 hours, C is closed and A and B fill the remaining part in 7 hours. How many hours would C take alone to fill the tank?", options: ["10 hours", "12 hours", "14 hours", "16 hours"], answer: "14 hours" },
      { id: "apt_h2", question: "A boat goes 24 km upstream and 28 km downstream in 6 hours. It goes 30 km upstream and 21 km downstream in 6.5 hours. Find the speed of the boat in still water.", options: ["8 km/h", "10 km/h", "12 km/h", "14 km/h"], answer: "10 km/h" },
      { id: "apt_h3", question: "A sum of money doubles itself at compound interest in 15 years. In how many years will it become eight times itself?", options: ["30 years", "45 years", "60 years", "75 years"], answer: "45 years" },
      { id: "apt_h4", question: "A container contains 40 liters of milk. From this container 4 liters of milk was taken out and replaced by water. This process was repeated further two times. How much milk is now contained by the container?", options: ["26.34 L", "29.16 L", "32.4 L", "36 L"], answer: "29.16 L" },
      { id: "apt_h5", question: "Find the number of ways in which the letters of the word 'LEADER' can be arranged.", options: ["360", "720", "144", "120"], answer: "360" },
      { id: "apt_h6", question: "A card is drawn from a pack of 52 cards. What is the probability that it is a king or a spade?", options: ["4/13", "17/52", "1/4", "16/52"], answer: "4/13" },
      { id: "apt_h7", question: "In a lottery, there are 10 prizes and 25 blanks. A ticket is drawn at random. What is the probability of getting a prize?", options: ["2/7", "5/7", "1/5", "2/5"], answer: "2/7" }
    ]
  },
  logical_reasoning: {
    name: "Logical Reasoning",
    icon: "🧠",
    description: "Logical deduction, sequence prediction, blood relations, syllogisms, and puzzle solving.",
    easy: [
      { id: "lr_e1", question: "Look at this series: 2, 4, 8, 16, 32, ... What number should come next?", options: ["40", "48", "64", "72"], answer: "64" },
      { id: "lr_e2", question: "If coding is written as 'DPFIMS' in a code, what is the next alphabet key pattern?", options: ["Linear offset", "Rotational offset", "Direct transposition", "None"], answer: "Linear offset" },
      { id: "lr_e3", question: "Pointing to a photograph, a man said: 'I have no brother or sister but that man's father is my father's son.' Whose photograph was it?", options: ["His own", "His son's", "His father's", "His nephew's"], answer: "His son's" },
      { id: "lr_e4", question: "Choose the word which is least like the other words in the group:", options: ["Copper", "Zinc", "Iron", "Coal"], answer: "Coal" },
      { id: "lr_e5", question: "Look at this series: 36, 34, 30, 28, 24, ... What number should come next?", options: ["20", "22", "23", "26"], answer: "22" },
      { id: "lr_e6", question: "Cup is to Lip as Bird is to:", options: ["Bush", "Grass", "Forest", "Beak"], answer: "Beak" },
      { id: "lr_e7", question: "Which word does NOT belong with the others?", options: ["Parsley", "Basil", "Dill", "Mayonnaise"], answer: "Mayonnaise" }
    ],
    medium: [
      { id: "lr_m1", question: "If 'A + B' means A is the brother of B; 'A - B' means A is the sister of B; what does 'P + Q - R' mean?", options: ["P is brother of R", "P is sister of R", "P is father of R", "P is uncle of R"], answer: "P is brother of R" },
      { id: "lr_m2", question: "Statements: All bags are pockets. All pockets are boxes. Conclusion: I. All bags are boxes. II. All boxes are pockets.", options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"], answer: "Only I follows" },
      { id: "lr_m3", question: "A man walks 5 km South, then turns right and walks 3 km. He turns left and walks 4 km. How far is he now from his starting point?", options: ["9 km", "10 km", "3√10 km", "5√2 km"], answer: "3√10 km" },
      { id: "lr_m4", question: "Look at this series: 8, 22, 8, 28, 8, ... What number should come next?", options: ["9", "32", "34", "8"], answer: "34" },
      { id: "lr_m5", question: "If South-East becomes North, North-East becomes West and so on, what will West become?", options: ["North-East", "North-West", "South-East", "South-West"], answer: "South-East" },
      { id: "lr_m6", question: "Which letter replaces the question mark in: A, D, I, P, ?", options: ["U", "W", "Y", "Z"], answer: "Y" },
      { id: "lr_m7", question: "If 'ROOM' is coded as 29, what is the code for 'HALL'?", options: ["17", "18", "19", "20"], answer: "19" }
    ],
    hard: [
      { id: "lr_h1", question: "Six boys A, B, C, D, E, and F are sitting in a circle facing the center. F is to the immediate left of A. B is sitting opposite E. C is sitting between E and D. Who is sitting opposite F?", options: ["A", "B", "C", "D"], answer: "D" },
      { id: "lr_h2", question: "In a row of 30 children, A is 11th from the right and there are 4 children between A and B. What is B's position from the left end of the row?", options: ["15th or 23rd", "16th or 24th", "15th or 25th", "14th or 24th"], answer: "15th or 25th" },
      { id: "lr_h3", question: "Statements: No square is a rectangle. All rectangles are circles. Conclusions: I. Some circles are rectangles. II. No circle is a square.", options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither follows"], answer: "Only I follows" },
      { id: "lr_h4", question: "If 1st January 2001 was a Monday, what day of the week was 1st January 2005?", options: ["Friday", "Saturday", "Sunday", "Thursday"], answer: "Saturday" },
      { id: "lr_h5", question: "How many odd numbers are there in the sequence: 5 8 2 1 9 4 3 7 6 which are immediately preceded by an even number?", options: ["1", "2", "3", "4"], answer: "2" },
      { id: "lr_h6", question: "If 'white' is called 'rain', 'rain' is called 'green', 'green' is called 'blue', 'blue' is called 'cloud', what is sky color?", options: ["blue", "cloud", "sky", "green"], answer: "cloud" },
      { id: "lr_h7", question: "B and C together have 24 cards. If B gives A 3 cards, B will have as many as E. How many cards does A have if he has 3 times C's?", options: ["24", "27", "30", "36"], answer: "27" }
    ]
  }
};

