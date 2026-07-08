export const localQuestions = {
  java: {
    easy: [
      {
        id: "java_e1",
        question: "Which of the following is a correct syntax to print a message in Java?",
        options: [
          "System.out.printLine(\"Hello\");",
          "System.out.println(\"Hello\");",
          "Console.WriteLine(\"Hello\");",
          "print(\"Hello\");"
        ],
        answer: "System.out.println(\"Hello\");"
      },
      {
        id: "java_e2",
        question: "What is the size of 'int' data type in Java?",
        options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"],
        answer: "4 bytes"
      },
      {
        id: "java_e3",
        question: "Which keyword is used to create a subclass in Java?",
        options: ["extends", "implements", "inherits", "subclass"],
        answer: "extends"
      },
      {
        id: "java_e4",
        question: "Which of these is NOT a primitive data type in Java?",
        options: ["int", "double", "boolean", "String"],
        answer: "String"
      },
      {
        id: "java_e5",
        question: "What is the default value of a boolean variable in Java?",
        options: ["true", "false", "null", "0"],
        answer: "false"
      }
    ],
    medium: [
      {
        id: "java_m1",
        question: "Which class is the superclass of all classes in Java?",
        options: ["Class", "Object", "System", "Super"],
        answer: "Object"
      },
      {
        id: "java_m2",
        question: "Which of the following is true about abstract classes in Java?",
        options: [
          "They cannot contain abstract methods",
          "They cannot be instantiated",
          "They must contain only abstract methods",
          "They can be instantiated directly using 'new'"
        ],
        answer: "They cannot be instantiated"
      },
      {
        id: "java_m3",
        question: "What is the purpose of the 'finally' block in Java exception handling?",
        options: [
          "To catch exceptions",
          "To throw exceptions",
          "To execute code after try-catch, regardless of whether an exception was thrown",
          "To define the final class variables"
        ],
        answer: "To execute code after try-catch, regardless of whether an exception was thrown"
      },
      {
        id: "java_m4",
        question: "Which component is responsible for converting Java bytecode into machine-specific code?",
        options: ["JDK", "JRE", "JVM", "Java Compiler"],
        answer: "JVM"
      },
      {
        id: "java_m5",
        question: "Which collection class allows duplicate elements and maintains insertion order?",
        options: ["HashSet", "ArrayList", "HashMap", "TreeSet"],
        answer: "ArrayList"
      }
    ],
    hard: [
      {
        id: "java_h1",
        question: "What is the main difference between fail-fast and fail-safe iterators?",
        options: [
          "Fail-fast throws ConcurrentModificationException if structure is modified during iteration; Fail-safe works on a clone",
          "Fail-safe throws ConcurrentModificationException; Fail-fast works on a clone",
          "Fail-fast is asynchronous; Fail-safe is synchronous",
          "There is no difference; they are synonymous"
        ],
        answer: "Fail-fast throws ConcurrentModificationException if structure is modified during iteration; Fail-safe works on a clone"
      },
      {
        id: "java_h2",
        question: "Which of the following statements is true about Java's Memory Model?",
        options: [
          "Local variables are stored on the Heap",
          "All objects are stored on the Stack",
          "Instance variables are stored on the Heap, local variables on the Stack",
          "Class definitions are stored in the Stack memory"
        ],
        answer: "Instance variables are stored on the Heap, local variables on the Stack"
      },
      {
        id: "java_h3",
        question: "What does the 'volatile' keyword do in Java?",
        options: [
          "Forces thread-local caching of variables",
          "Guarantees that writes to a variable are immediately visible to all threads",
          "Prevents variables from being garbage collected",
          "Allows variables to be modified only inside synchronized blocks"
        ],
        answer: "Guarantees that writes to a variable are immediately visible to all threads"
      },
      {
        id: "java_h4",
        question: "What is a 'phantom reference' in Java?",
        options: [
          "A reference that is garbage collected only when memory is extremely low",
          "A reference that has been cleared by the garbage collector, used to perform pre-mortem cleanup actions",
          "A reference that cannot be obtained through standard reflection",
          "An alias for static final variables"
        ],
        answer: "A reference that has been cleared by the garbage collector, used to perform pre-mortem cleanup actions"
      },
      {
        id: "java_h5",
        question: "Which of the following implements the 'Happens-Before' relationship in Java concurrent programming?",
        options: [
          "Acquiring a lock happens before releasing that same lock",
          "A write to a volatile variable happens before subsequent reads of that variable",
          "Starting a thread happens before actions in the started thread",
          "Both B and C are correct"
        ],
        answer: "Both B and C are correct"
      }
    ]
  },
  python: {
    easy: [
      {
        id: "py_e1",
        question: "How do you start a comment in Python?",
        options: ["// This is a comment", "/* This is a comment */", "# This is a comment", "<!-- This is a comment -->"],
        answer: "# This is a comment"
      },
      {
        id: "py_e2",
        question: "Which data type is used to store ordered, mutable sequences in Python?",
        options: ["tuple", "list", "dict", "set"],
        answer: "list"
      },
      {
        id: "py_e3",
        question: "What is the correct way to write a function in Python?",
        options: ["function myFunc():", "def myFunc():", "void myFunc():", "create myFunc():"],
        answer: "def myFunc():"
      },
      {
        id: "py_e4",
        question: "Which of the following operators is used for exponentiation (power) in Python?",
        options: ["^", "**", "pow", "xs"],
        answer: "**"
      },
      {
        id: "py_e5",
        question: "What is the output of len([1, 2, 3, 4]) in Python?",
        options: ["3", "4", "5", "Error"],
        answer: "4"
      }
    ],
    medium: [
      {
        id: "py_m1",
        question: "How does Python handle memory management?",
        options: [
          "Manual memory allocation and deallocation",
          "Reference counting and a cyclic garbage collector",
          "It delegates all memory tasks to the host operating system",
          "Only stack-based allocation without garbage collection"
        ],
        answer: "Reference counting and a cyclic garbage collector"
      },
      {
        id: "py_m2",
        question: "What is the output of the expression: [x * 2 for x in range(3)]?",
        options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "[1, 2, 3]"],
        answer: "[0, 2, 4]"
      },
      {
        id: "py_m3",
        question: "Which of the following is true about Python dictionary keys?",
        options: [
          "They must be mutable objects",
          "They must be immutable and hashable",
          "They can be of any type, including lists and dicts",
          "They must be strings only"
        ],
        answer: "They must be immutable and hashable"
      },
      {
        id: "py_m4",
        question: "What is the purpose of the 'self' parameter in a class method in Python?",
        options: [
          "It represents the class type itself",
          "It is a keyword to allocate memory for the instance",
          "It references the current instance of the class",
          "It is optional and does not serve any special purpose"
        ],
        answer: "It references the current instance of the class"
      },
      {
        id: "py_m5",
        question: "How do you handle exceptions in Python?",
        options: [
          "try/catch blocks",
          "try/except blocks",
          "do/catch blocks",
          "throw/rescue blocks"
        ],
        answer: "try/except blocks"
      }
    ],
    hard: [
      {
        id: "py_h1",
        question: "What is the Global Interpreter Lock (GIL) in Python?",
        options: [
          "A lock that prevents multiple processes from accessing the same file",
          "A mechanism that allows only one thread to execute Python bytecode at a time",
          "A encryption lock for Python package installation",
          "A security feature preventing unauthorized module imports"
        ],
        answer: "A mechanism that allows only one thread to execute Python bytecode at a time"
      },
      {
        id: "py_h2",
        question: "What is a metaclass in Python?",
        options: [
          "A class that inherits from multiple base classes",
          "A class whose instances are classes themselves",
          "A utility class for database operations",
          "A compiler plugin for accelerating math functions"
        ],
        answer: "A class whose instances are classes themselves"
      },
      {
        id: "py_h3",
        question: "What will be the output of: print(type(type)) in Python?",
        options: ["<class 'object'>", "<class 'type'>", "<class 'class'>", "Error"],
        answer: "<class 'type'>"
      },
      {
        id: "py_h4",
        question: "Which of the following represents a generator expression?",
        options: [
          "[x for x in range(10)]",
          "{x for x in range(10)}",
          "(x for x in range(10))",
          "{x: x for x in range(10)}"
        ],
        answer: "(x for x in range(10))"
      },
      {
        id: "py_h5",
        question: "What does the '__slots__' declaration do in a Python class?",
        options: [
          "Allows class instances to dynamically add any attributes at runtime",
          "Optimizes performance by restricting instances to a predefined set of attributes and avoiding dictionary overhead",
          "Defines private methods within the class",
          "Binds slots to GUI widgets"
        ],
        answer: "Optimizes performance by restricting instances to a predefined set of attributes and avoiding dictionary overhead"
      }
    ]
  },
  html: {
    easy: [
      {
        id: "html_e1",
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language",
          "Hyper Tech Modern Language"
        ],
        answer: "Hyper Text Markup Language"
      },
      {
        id: "html_e2",
        question: "Who is making the Web standards?",
        options: ["Google", "Microsoft", "The World Wide Web Consortium (W3C)", "Mozilla"],
        answer: "The World Wide Web Consortium (W3C)"
      },
      {
        id: "html_e3",
        question: "Which is the correct HTML element for the largest heading?",
        options: ["<heading>", "<h6>", "<head>", "<h1>"],
        answer: "<h1>"
      },
      {
        id: "html_e4",
        question: "What is the correct HTML element for inserting a line break?",
        options: ["<break>", "<br>", "<lb>", "<next>"],
        answer: "<br>"
      },
      {
        id: "html_e5",
        question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
        options: ["alt", "title", "src", "longdesc"],
        answer: "alt"
      }
    ],
    medium: [
      {
        id: "html_m1",
        question: "Which HTML5 element is used to display a scalar measurement within a known range?",
        options: ["<range>", "<meter>", "<progress>", "<measure>"],
        answer: "<meter>"
      },
      {
        id: "html_m2",
        question: "In HTML, which attribute is used to specify that an input field must be filled out before submitting the form?",
        options: ["validate", "placeholder", "required", "mandatory"],
        answer: "required"
      },
      {
        id: "html_m3",
        question: "Which HTML5 tag is used to specify footer content for a document or section?",
        options: ["<bottom>", "<foot>", "<footer>", "<section-footer>"],
        answer: "<footer>"
      },
      {
        id: "html_m4",
        question: "What is the purpose of the <details> element in HTML5?",
        options: [
          "To show technical specifications of a web server",
          "To define an interactive widget that the user can open and close to see additional information",
          "To describe metadata about the web page layout",
          "To represent a list of user contacts"
        ],
        answer: "To define an interactive widget that the user can open and close to see additional information"
      },
      {
        id: "html_m5",
        question: "What does the 'target=\"_blank\"' attribute do in an anchor (<a>) tag?",
        options: [
          "Opens the linked document in the same frame/window",
          "Opens the linked document in a new window or tab",
          "Downloads the document directly without opening",
          "Clears the page's current history session"
        ],
        answer: "Opens the linked document in a new window or tab"
      }
    ],
    hard: [
      {
        id: "html_h1",
        question: "Which of the following is true about the HTML5 'defer' attribute for <script> tags?",
        options: [
          "It downloads and executes the script concurrently while parsing HTML, blocking the rendering thread",
          "It downloads the script while HTML parsing is in progress but defers execution until the HTML document is fully parsed",
          "It pauses HTML parsing, downloads the script, executes it, then resumes parsing",
          "It executes the script before the DOMContentLoaded event but after the window onload event"
        ],
        answer: "It downloads the script while HTML parsing is in progress but defers execution until the HTML document is fully parsed"
      },
      {
        id: "html_h2",
        question: "What is the purpose of the 'srcset' attribute in the <img> tag?",
        options: [
          "To load multiple source files consecutively as an animation slideshow",
          "To provide different image resolutions and dimensions for responsive designs, letting the browser choose the best match",
          "To define transition effects when images are hovered",
          "To secure image paths by encrypting the URL parameters"
        ],
        answer: "To provide different image resolutions and dimensions for responsive designs, letting the browser choose the best match"
      },
      {
        id: "html_h3",
        question: "In HTML5, what does the 'contenteditable' attribute do?",
        options: [
          "Makes the text content read-only and searchable",
          "Allows the user to edit the text contents of the element directly within the browser",
          "Identifies elements that can be target containers for drag-and-drop operations",
          "Styles the element to look like a standard textarea"
        ],
        answer: "Allows the user to edit the text contents of the element directly within the browser"
      },
      {
        id: "html_h4",
        question: "What does the 'preload=\"metadata\"' attribute in an HTML5 <video> tag do?",
        options: [
          "Preloads the entire video file immediately",
          "Does not preload any data of the video at all",
          "Preloads only the basic details of the video (dimensions, first frame, track list, duration) without fetching the video stream",
          "Autoplays the video as soon as the metadata is loaded"
        ],
        answer: "Preloads only the basic details of the video (dimensions, first frame, track list, duration) without fetching the video stream"
      },
      {
        id: "html_h5",
        question: "What is the significance of the 'rel=\"noopener noreferrer\"' attribute on external links?",
        options: [
          "It improves SEO indexing search rankings for outbound links",
          "It prevents the target page from accessing the window.opener reference and blocks referrer information, mitigating security vulnerabilities",
          "It enables styling properties for linked domains",
          "It tells the browser to cache files locally for offline use"
        ],
        answer: "It prevents the target page from accessing the window.opener reference and blocks referrer information, mitigating security vulnerabilities"
      }
    ]
  },
  css: {
    easy: [
      {
        id: "css_e1",
        question: "What does CSS stand for?",
        options: [
          "Computer Style Sheets",
          "Cascading Style Sheets",
          "Creative Style Sheets",
          "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
      },
      {
        id: "css_e2",
        question: "What is the correct HTML reference to link an external style sheet?",
        options: [
          "<stylesheet>mystyle.css</stylesheet>",
          "<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\">",
          "<style src=\"mystyle.css\">",
          "<!-- style: mystyle.css -->"
        ],
        answer: "<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\">"
      },
      {
        id: "css_e3",
        question: "Which HTML tag is used to define internal style sheets?",
        options: ["<css>", "<script>", "<style>", "<design>"],
        answer: "<style>"
      },
      {
        id: "css_e4",
        question: "Which property is used to change the background color of an element in CSS?",
        options: ["color", "bgcolor", "background-color", "bg-color"],
        answer: "background-color"
      },
      {
        id: "css_e5",
        question: "Which CSS property controls the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: "font-size"
      }
    ],
    medium: [
      {
        id: "css_m1",
        question: "How do you select all elements with the class name 'test' in CSS?",
        options: ["test", "#test", ".test", "*test"],
        answer: ".test"
      },
      {
        id: "css_m2",
        question: "What is the correct order of the Box Model from outer to inner?",
        options: [
          "Margin, Border, Padding, Content",
          "Border, Margin, Padding, Content",
          "Margin, Padding, Border, Content",
          "Content, Padding, Border, Margin"
        ],
        answer: "Margin, Border, Padding, Content"
      },
      {
        id: "css_m3",
        question: "What does the CSS declaration 'box-sizing: border-box;' do?",
        options: [
          "Adds a double border to the element box",
          "Includes padding and border in the element's total width and height",
          "Excludes padding and border from the width and height, sizing only the content box",
          "Locks the box dimensions to prevent resizing"
        ],
        answer: "Includes padding and border in the element's total width and height"
      },
      {
        id: "css_m4",
        question: "Which of the following values is NOT a valid value for the 'position' property in CSS?",
        options: ["static", "relative", "absolute", "center"],
        answer: "center"
      },
      {
        id: "css_m5",
        question: "How do you align items along the primary axis in a CSS Flexbox container?",
        options: ["align-items", "justify-content", "align-content", "flex-direction"],
        answer: "justify-content"
      }
    ],
    hard: [
      {
        id: "css_h1",
        question: "What is the CSS specificity hierarchy value for an ID selector compared to a Class selector?",
        options: [
          "ID has specificity of 0,1,0,0 (100) while Class has 0,0,1,0 (10)",
          "ID has specificity of 0,0,1,0 (10) while Class has 0,1,0,0 (100)",
          "They have equal specificity, the last declaration rules",
          "ID specificity is only applied if declared inline"
        ],
        answer: "ID has specificity of 0,1,0,0 (100) while Class has 0,0,1,0 (10)"
      },
      {
        id: "css_h2",
        question: "What does the 'will-change' property do in CSS?",
        options: [
          "Triggers a JavaScript event when the element style updates",
          "Informs the browser of expected changes to an element's properties, allowing it to optimize rendering beforehand (like using GPU acceleration)",
          "Forcibly resets all styling configurations of an element",
          "Prevents any styling modification by locking the class values"
        ],
        answer: "Informs the browser of expected changes to an element's properties, allowing it to optimize rendering beforehand (like using GPU acceleration)"
      },
      {
        id: "css_h3",
        question: "What is the difference between the CSS grid properties 'grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))' and 'repeat(auto-fill, ...)'?",
        options: [
          "auto-fit fills the row with empty columns; auto-fill expands elements to fill remaining space",
          "auto-fill creates columns to fill the row (even if empty); auto-fit collapses empty tracks and stretches active ones to fit the row width",
          "auto-fit works only with rows; auto-fill works only with columns",
          "There is no functional difference"
        ],
        answer: "auto-fill creates columns to fill the row (even if empty); auto-fit collapses empty tracks and stretches active ones to fit the row width"
      },
      {
        id: "css_h4",
        question: "Which of the following is true about CSS Custom Properties (Variables)?",
        options: [
          "They are preprocessed and cannot be changed dynamically in JavaScript",
          "They follow the cascade and can be updated dynamically at runtime via JavaScript's 'style.setProperty()'",
          "They must start with a single hyphen (-) prefix",
          "They are only accessible within standard media query definitions"
        ],
        answer: "They follow the cascade and can be updated dynamically at runtime via JavaScript's 'style.setProperty()'"
      },
      {
        id: "css_h5",
        question: "What is a 'containing block' in CSS, and why is it important for absolutely positioned elements?",
        options: [
          "It is the main viewport container",
          "It is the ancestor element relative to which the absolutely positioned element is sized and positioned (usually the nearest ancestor with a position other than static)",
          "It is the flexbox item representing parent grids",
          "It is a border block keeping child divs inside the DOM layout"
        ],
        answer: "It is the ancestor element relative to which the absolutely positioned element is sized and positioned (usually the nearest ancestor with a position other than static)"
      }
    ]
  },
  javascript: {
    easy: [
      {
        id: "js_e1",
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: ["var", "let", "const", "mutable"],
        answer: "const"
      },
      {
        id: "js_e2",
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: ["msgBox('Hello World');", "alertBox('Hello World');", "alert('Hello World');", "msg('Hello World');"],
        answer: "alert('Hello World');"
      },
      {
        id: "js_e3",
        question: "How do you create a function in JavaScript?",
        options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "def myFunction()"],
        answer: "function myFunction()"
      },
      {
        id: "js_e4",
        question: "How do you write an IF statement in JavaScript?",
        options: ["if i = 5 then", "if (i == 5)", "if i == 5 then", "if i = 5"],
        answer: "if (i == 5)"
      },
      {
        id: "js_e5",
        question: "What is the correct way to write a JavaScript array?",
        options: [
          "let colors = (1:'red', 2:'green', 3:'blue')",
          "let colors = [\"red\", \"green\", \"blue\"]",
          "let colors = \"red\", \"green\", \"blue\"",
          "let colors = 1 = (\"red\"), 2 = (\"green\")"
        ],
        answer: "[red, green, blue]"
      }
    ],
    medium: [
      {
        id: "js_m1",
        question: "What is the difference between '==' and '===' in JavaScript?",
        options: [
          "'==' compares only type; '===' compares only value",
          "'==' compares value after performing implicit type coercion; '===' compares both value and type without coercion",
          "There is no difference; they are interchangeable",
          "'===' is deprecated and should not be used"
        ],
        answer: "'==' compares value after performing implicit type coercion; '===' compares both value and type without coercion"
      },
      {
        id: "js_m2",
        question: "What is a closure in JavaScript?",
        options: [
          "A method that terminates a recursive loop",
          "The combination of a function bundled together with references to its surrounding state (the lexical environment)",
          "An action that closes the browser window",
          "An internal compilation safety check"
        ],
        answer: "The combination of a function bundled together with references to its surrounding state (the lexical environment)"
      },
      {
        id: "js_m3",
        question: "What is the output of the expression: typeof null in JavaScript?",
        options: ["\"null\"", "\"undefined\"", "\"object\"", "\"boolean\""],
        answer: "\"object\""
      },
      {
        id: "js_m4",
        question: "Which of the following array methods creates a new array with all elements that pass a test?",
        options: ["map()", "forEach()", "filter()", "reduce()"],
        answer: "filter()"
      },
      {
        id: "js_m5",
        question: "What is the purpose of the 'Promise.all()' method in JavaScript?",
        options: [
          "Resolves immediately if any of the promises resolve",
          "Executes a list of promises sequentially, pausing on rejection",
          "Returns a single Promise that resolves when all of the input promises have resolved, or rejects if any input promise rejects",
          "Cancels all other pending promises in the runtime event loop"
        ],
        answer: "Returns a single Promise that resolves when all of the input promises have resolved, or rejects if any input promise rejects"
      }
    ],
    hard: [
      {
        id: "js_h1",
        question: "What is 'hoisting' in JavaScript?",
        options: [
          "The mechanism of raising exceptions up the call stack",
          "The process where the interpreter appears to move the declarations of variables, functions, or classes to the top of their scope prior to execution",
          "A performance caching mechanism for closures",
          "The dynamic compilation of modules at runtime"
        ],
        answer: "The process where the interpreter appears to move the declarations of variables, functions, or classes to the top of their scope prior to execution"
      },
      {
        id: "js_h2",
        question: "What is the event loop in JavaScript, and how does it handle asynchronous callbacks?",
        options: [
          "A loop running on a separate thread that interrupts the main code execution to process callbacks",
          "A continuous cycle that checks the Call Stack and, if empty, takes the first task from the Callback/Task Queue and pushes it to the Call Stack for execution",
          "A compilation step that compiles async functions into simple for loops",
          "A mechanism that blocks the UI until API requests complete"
        ],
        answer: "A continuous cycle that checks the Call Stack and, if empty, takes the first task from the Callback/Task Queue and pushes it to the Call Stack for execution"
      },
      {
        id: "js_h3",
        question: "What will be the output of the following code: console.log(0.1 + 0.2 === 0.3);?",
        options: ["true", "false", "undefined", "TypeError"],
        answer: "false"
      },
      {
        id: "js_h4",
        question: "What is the difference between 'Object.freeze()' and 'Object.seal()'?",
        options: [
          "freeze() prevents any modification of existing property values; seal() allows editing existing property values but prevents adding/deleting properties",
          "seal() prevents any modification; freeze() allows adding properties but not editing them",
          "They are exact aliases",
          "freeze() works only on arrays; seal() works only on objects"
        ],
        answer: "freeze() prevents any modification of existing property values; seal() allows editing existing property values but prevents adding/deleting properties"
      },
      {
        id: "js_h5",
        question: "Which of the following is true about JavaScript's 'Symbol' data type?",
        options: [
          "Symbols are string aliases that can be modified dynamically",
          "Every Symbol value returned from Symbol() is unique and immutable, often used as unique keys for object properties to avoid collisions",
          "Symbols are memory addresses pointing to classes",
          "Symbols are special numbers representing binary bits"
        ],
        answer: "Every Symbol value returned from Symbol() is unique and immutable, often used as unique keys for object properties to avoid collisions"
      }
    ]
  }
};
