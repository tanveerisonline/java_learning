import { useMemo, useState } from 'react'
import './App.css'

const TOPICS = [
  {
    id: 'intro',
    title: 'Introduction',
    sections: [
      {
        id: 'java-overview',
        title: 'Java Overview',
        items: [
          {
            id: 'what-is-java',
            title: 'What is Java',
            body:
              'Java is a high-level, class-based, object-oriented language used to build desktop, web, mobile and enterprise applications. It runs on the Java Virtual Machine (JVM) so the same bytecode can run on many platforms.',
          },
          {
            id: 'java-features',
            title: 'Key Features',
            body:
              'Key Java features include platform independence, strong memory management, a rich standard library, object-oriented design, multithreading support, and a huge ecosystem of frameworks and tools.',
          },
          {
            id: 'jvm-jdk-jre',
            title: 'JVM, JDK, JRE',
            body:
              'The JVM executes compiled Java bytecode. The JDK includes the JVM plus development tools like the compiler. The JRE includes the JVM and libraries needed only to run Java applications.',
          },
        ],
      },
      {
        id: 'first-program',
        title: 'First Java Program',
        items: [
          {
            id: 'main-class',
            title: 'Main Class and main Method',
            body:
              'Every standalone Java program starts from public static void main(String[] args). The class containing this method is the entry point and is loaded first by the JVM.',
          },
          {
            id: 'print-vs-println',
            title: 'print vs println',
            body:
              'System.out.print writes text without a newline. System.out.println writes text followed by a newline so the next output appears on a new line.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-types',
    title: 'Data Types',
    sections: [
      {
        id: 'primitive',
        title: 'Primitive Data Types',
        items: [
          { id: 'byte', title: 'byte', body: '8-bit signed integer. Range: -128 to 127.' },
          { id: 'short', title: 'short', body: '16-bit signed integer. Range: -32768 to 32767.' },
          { id: 'int', title: 'int', body: '32-bit signed integer. Commonly used for whole numbers.' },
          { id: 'long', title: 'long', body: '64-bit signed integer. Used for large whole numbers.' },
          { id: 'float', title: 'float', body: '32-bit floating point number. Used when precision is less critical.' },
          { id: 'double', title: 'double', body: '64-bit floating point number. Default choice for decimals.' },
          { id: 'char', title: 'char', body: '16-bit Unicode character. Represents a single character.' },
          { id: 'boolean', title: 'boolean', body: 'Logical type that represents true or false.' },
        ],
      },
      {
        id: 'reference',
        title: 'Reference Types',
        items: [
          { id: 'string', title: 'String', body: 'Immutable sequence of characters stored as a reference on the heap.' },
          { id: 'array', title: 'Array', body: 'Fixed-size indexed collection of elements of the same type.' },
          { id: 'class', title: 'Class', body: 'Blueprint that defines the state and behavior of objects.' },
          { id: 'interface', title: 'Interface', body: 'Contract that specifies methods a class must implement.' },
        ],
      },
    ],
  },
  {
    id: 'operators',
    title: 'Operators',
    sections: [
      {
        id: 'operator-basics',
        title: 'Operator Categories',
        items: [
          {
            id: 'arithmetic-operators',
            title: 'Arithmetic Operators',
            body:
              'Arithmetic operators perform basic math: +, -, *, /, %. They work on numeric types and follow standard precedence rules.',
          },
          {
            id: 'relational-operators',
            title: 'Relational Operators',
            body:
              'Relational operators compare values: ==, !=, >, <, >=, <= and return boolean results used in conditions.',
          },
          {
            id: 'logical-operators',
            title: 'Logical Operators',
            body:
              'Logical operators &&, || and ! combine or invert boolean expressions and are heavily used inside if and loop conditions.',
          },
          {
            id: 'bitwise-operators',
            title: 'Bitwise Operators',
            body:
              'Bitwise operators &, |, ^, ~, <<, >>, >>> operate on bits of integer values and are useful for low-level tasks.',
          },
          {
            id: 'assignment-operators',
            title: 'Assignment Operators',
            body:
              'Assignment operators like =, +=, -=, *=, /= combine assignment with an operation to update variables concisely.',
          },
          {
            id: 'ternary-operator',
            title: 'Ternary Operator',
            body:
              'The ternary operator condition ? valueIfTrue : valueIfFalse provides a compact inline conditional expression.',
          },
        ],
      },
    ],
  },
  {
    id: 'control-flow',
    title: 'Control Flow',
    sections: [
      {
        id: 'branching',
        title: 'Branching Statements',
        items: [
          {
            id: 'if-else',
            title: 'if / else',
            body:
              'if and else allow code to run conditionally based on boolean expressions. Nested if chains handle multiple cases.',
          },
          {
            id: 'switch',
            title: 'switch',
            body:
              'switch selects a branch based on the value of an expression. Modern Java supports switch expressions and pattern matching.',
          },
        ],
      },
      {
        id: 'loops',
        title: 'Loops',
        items: [
          {
            id: 'for-loop',
            title: 'for loop',
            body:
              'for loops are used when you know the number of iterations. They include initialization, condition and update sections.',
          },
          {
            id: 'while-loop',
            title: 'while and do-while',
            body:
              'while repeats while a condition is true. do-while executes the body at least once before checking the condition.',
          },
          {
            id: 'for-each',
            title: 'Enhanced for loop',
            body:
              'The enhanced for loop (for-each) iterates over arrays and collections without managing an index manually.',
          },
          {
            id: 'break-continue',
            title: 'break and continue',
            body:
              'break exits a loop early, while continue skips the current iteration and moves to the next.',
          },
        ],
      },
    ],
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    sections: [
      {
        id: 'classes-objects',
        title: 'Classes and Objects',
        items: [
          {
            id: 'class-definition',
            title: 'Defining Classes',
            body:
              'A class groups related fields and methods. Instances of a class are objects created with the new keyword.',
          },
          {
            id: 'constructors',
            title: 'Constructors',
            body:
              'Constructors initialize new objects. They have the same name as the class and no return type.',
          },
          {
            id: 'this-keyword',
            title: 'this keyword',
            body:
              'this refers to the current object and is used to distinguish instance fields from method parameters or to call other constructors.',
          },
          {
            id: 'static-members',
            title: 'static Members',
            body:
              'static fields and methods belong to the class rather than any instance and are accessed without creating objects.',
          },
        ],
      },
      {
        id: 'principles',
        title: 'OOP Principles',
        items: [
          {
            id: 'encapsulation',
            title: 'Encapsulation',
            body:
              'Encapsulation hides internal state behind methods and uses access modifiers to control visibility.',
          },
          {
            id: 'inheritance',
            title: 'Inheritance',
            body:
              'Inheritance lets a class extend another class to reuse and specialize behavior using the extends keyword.',
          },
          {
            id: 'polymorphism',
            title: 'Polymorphism',
            body:
              'Polymorphism allows one reference type to refer to objects of many forms. Overriding methods enables runtime dispatch.',
          },
          {
            id: 'abstraction',
            title: 'Abstraction',
            body:
              'Abstraction focuses on exposing essential behavior while hiding implementation details, often via abstract classes and interfaces.',
          },
        ],
      },
      {
        id: 'interfaces-abstract',
        title: 'Interfaces and Abstract Classes',
        items: [
          {
            id: 'interfaces',
            title: 'Interfaces',
            body:
              'Interfaces declare methods that implementing classes must provide. They support multiple inheritance of type.',
          },
          {
            id: 'abstract-classes',
            title: 'Abstract Classes',
            body:
              'Abstract classes can define both abstract and concrete methods and cannot be instantiated directly.',
          },
        ],
      },
    ],
  },
  {
    id: 'strings-arrays',
    title: 'Strings and Arrays',
    sections: [
      {
        id: 'strings',
        title: 'Strings',
        items: [
          {
            id: 'string-class',
            title: 'String Class',
            body:
              'String represents immutable text. Common operations include concatenation, substring, replace and search methods.',
          },
          {
            id: 'stringbuilder',
            title: 'StringBuilder and StringBuffer',
            body:
              'StringBuilder and StringBuffer are mutable string builders that are efficient for many concatenation operations.',
          },
        ],
      },
      {
        id: 'arrays',
        title: 'Arrays',
        items: [
          {
            id: 'one-dim-array',
            title: 'One-dimensional Arrays',
            body:
              'One-dimensional arrays store a linear sequence of elements indexed from zero. Their size is fixed at creation.',
          },
          {
            id: 'multi-dim-array',
            title: 'Multidimensional Arrays',
            body:
              'Multidimensional arrays (like int[][]) represent tables or matrices and are arrays of arrays.',
          },
        ],
      },
    ],
  },
  {
    id: 'collections',
    title: 'Collections and Generics',
    sections: [
      {
        id: 'collections-overview',
        title: 'Collections Framework',
        items: [
          {
            id: 'list',
            title: 'List',
            body:
              'List is an ordered collection that can contain duplicates. Common implementations are ArrayList and LinkedList.',
          },
          {
            id: 'set',
            title: 'Set',
            body:
              'Set is a collection that contains no duplicate elements. HashSet and LinkedHashSet are common implementations.',
          },
          {
            id: 'map',
            title: 'Map',
            body:
              'Map stores key-value pairs. HashMap, LinkedHashMap and TreeMap are widely used implementations.',
          },
          {
            id: 'queue',
            title: 'Queue and Deque',
            body:
              'Queue represents a first-in, first-out collection. Deque supports adding and removing from both ends.',
          },
        ],
      },
      {
        id: 'generics',
        title: 'Generics',
        items: [
          {
            id: 'generic-classes',
            title: 'Generic Classes',
            body:
              'Generic classes use type parameters so one class can work with many types in a type-safe way.',
          },
          {
            id: 'generic-methods',
            title: 'Generic Methods',
            body:
              'Generic methods declare type parameters on the method to operate safely on many possible types.',
          },
          {
            id: 'wildcards',
            title: 'Wildcards',
            body:
              'Wildcards like ? extends and ? super make generic APIs more flexible while keeping type safety.',
          },
        ],
      },
    ],
  },
  {
    id: 'exceptions',
    title: 'Exceptions and Error Handling',
    sections: [
      {
        id: 'exception-basics',
        title: 'Exception Basics',
        items: [
          {
            id: 'checked-unchecked',
            title: 'Checked vs Unchecked',
            body:
              'Checked exceptions must be declared or handled. Unchecked exceptions inherit from RuntimeException and represent programming errors.',
          },
          {
            id: 'try-catch-finally',
            title: 'try, catch, finally',
            body:
              'try marks protected code, catch handles specific exception types, and finally runs cleanup code regardless of success.',
          },
          {
            id: 'throw-throws',
            title: 'throw and throws',
            body:
              'throw creates and raises an exception object. throws declares that a method might propagate certain exception types.',
          },
        ],
      },
    ],
  },
  {
    id: 'multithreading',
    title: 'Multithreading',
    sections: [
      {
        id: 'thread-basics',
        title: 'Thread Basics',
        items: [
          {
            id: 'creating-threads',
            title: 'Creating Threads',
            body:
              'Threads can be created by extending Thread or implementing Runnable and passing it to a Thread instance.',
          },
          {
            id: 'thread-lifecycle',
            title: 'Thread Lifecycle',
            body:
              'Threads go through states such as new, runnable, running, blocked, waiting and terminated.',
          },
        ],
      },
      {
        id: 'synchronization',
        title: 'Synchronization',
        items: [
          {
            id: 'synchronized-keyword',
            title: 'synchronized keyword',
            body:
              'The synchronized keyword ensures that only one thread at a time can execute a critical section on a given monitor.',
          },
          {
            id: 'locks',
            title: 'Locks and Concurrency Utilities',
            body:
              'java.util.concurrent provides Lock, ExecutorService, concurrent collections and other high-level concurrency utilities.',
          },
        ],
      },
    ],
  },
  {
    id: 'io-nio',
    title: 'File I/O and NIO',
    sections: [
      {
        id: 'classic-io',
        title: 'Classic I/O (java.io)',
        items: [
          {
            id: 'streams',
            title: 'Streams',
            body:
              'InputStream and OutputStream handle byte-based input and output. Reader and Writer handle character-based operations.',
          },
          {
            id: 'file-handling',
            title: 'File Handling',
            body:
              'File and related classes let you create, delete and inspect files and directories on disk.',
          },
        ],
      },
      {
        id: 'nio',
        title: 'NIO and NIO.2',
        items: [
          {
            id: 'paths-files',
            title: 'Paths and Files',
            body:
              'The java.nio.file API introduces Path, Files and other utility classes for modern, efficient file I/O.',
          },
          {
            id: 'buffers-channels',
            title: 'Buffers and Channels',
            body:
              'Buffers and channels provide non-blocking, scalable I/O in the original NIO package.',
          },
        ],
      },
    ],
  },
  {
    id: 'lambdas-streams',
    title: 'Lambdas and Streams',
    sections: [
      {
        id: 'lambdas',
        title: 'Lambda Expressions',
        items: [
          {
            id: 'lambda-basics',
            title: 'Lambda Basics',
            body:
              'Lambdas are concise functions that can be passed as values. They implement functional interfaces with a single abstract method.',
          },
          {
            id: 'method-references',
            title: 'Method References',
            body:
              'Method references like ClassName::method provide a shorthand for common lambda patterns that just call an existing method.',
          },
        ],
      },
      {
        id: 'streams-api',
        title: 'Streams API',
        items: [
          {
            id: 'stream-pipeline',
            title: 'Stream Pipeline',
            body:
              'A stream pipeline consists of a source, intermediate operations like map and filter, and a terminal operation such as collect.',
          },
          {
            id: 'stream-operations',
            title: 'Common Operations',
            body:
              'Common stream operations include map, filter, sorted, distinct, limit, skip, reduce and collect.',
          },
        ],
      },
    ],
  },
  {
    id: 'jdbc',
    title: 'JDBC and Database Access',
    sections: [
      {
        id: 'jdbc-basics',
        title: 'JDBC Basics',
        items: [
          {
            id: 'jdbc-steps',
            title: 'Connecting with JDBC',
            body:
              'JDBC involves loading the driver, obtaining a Connection, creating a Statement or PreparedStatement and executing SQL.',
          },
          {
            id: 'resultset',
            title: 'ResultSet',
            body:
              'ResultSet represents tabular data returned by a query and lets you iterate over rows and read column values.',
          },
        ],
      },
      {
        id: 'jdbc-best-practices',
        title: 'Best Practices',
        items: [
          {
            id: 'resource-management',
            title: 'Resource Management',
            body:
              'Always close connections, statements and result sets, ideally using try-with-resources for automatic cleanup.',
          },
          {
            id: 'sql-injection',
            title: 'Avoiding SQL Injection',
            body:
              'Use PreparedStatement with bind parameters to avoid SQL injection and improve performance.',
          },
        ],
      },
    ],
  },
]

function App() {
  const [activeTopicId, setActiveTopicId] = useState(TOPICS[0]?.id ?? '')
  const [activeItemId, setActiveItemId] = useState(null)
  const [menuOpen, setMenuOpen] = useState(true)
  const activeTopic = useMemo(() => TOPICS.find(t => t.id === activeTopicId), [activeTopicId])

  const onSelectTopic = id => {
    setActiveTopicId(id)
    setActiveItemId(null)
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth
    if (viewportWidth < 1024) setMenuOpen(false)
  }

  const onSelectItemFromMenu = (topicId, itemId) => {
    setActiveTopicId(topicId)
    setActiveItemId(itemId)
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth
    if (viewportWidth < 1024) setMenuOpen(false)
  }

  const toggleMenu = () => setMenuOpen(v => !v)

  const renderContent = () => {
    if (!activeTopic) return null
    if (!activeTopic.sections) {
      return (
        <div className="card glass">
          <h2 className="content-title">{activeTopic.title}</h2>
          <p className="content-body">{activeTopic.body}</p>
        </div>
      )
    }
    const sectionWithItem =
      activeTopic.sections.find(s => s.items.some(i => i.id === activeItemId)) ??
      activeTopic.sections[0]
    const item =
      (activeItemId &&
        sectionWithItem.items.find(i => i.id === activeItemId)) ??
      sectionWithItem.items[0]
    return (
      <div className="card glass">
        <p className="content-path">
          {activeTopic.title} {'>'} {sectionWithItem.title}
        </p>
        <h2 className="content-title">{item.title}</h2>
        <p className="content-body">{item.body}</p>
      </div>
    )
  }

  return (
    <div className="app">
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main-content').focus();
        }}
      >
        Skip to main content
      </a>
      
      <button
        className="toggle-btn"
        onClick={toggleMenu}
        aria-label={menuOpen ? 'Hide menu' : 'Show menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? 'Hide Menu' : 'Show Menu'}
      </button>
      
      <aside 
        className={`sidebar ${menuOpen ? 'open' : 'hidden'}`}
        aria-label="Navigation menu"
        role="navigation"
      >
        <div className="brand">
          <div className="brand-mark">JL</div>
          <div className="brand-name">Java Learning</div>
        </div>
        <nav className="menu">
          {TOPICS.map(t => (
            <div key={t.id} className="menu-group">
              <button
                className={`menu-item ${activeTopicId === t.id ? 'active' : ''}`}
                onClick={() => onSelectTopic(t.id)}
                aria-current={activeTopicId === t.id ? 'page' : undefined}
              >
                {t.title}
              </button>
              {t.sections && activeTopicId === t.id && (
                <div className="submenu">
                  {t.sections.map(s => (
                    <div key={s.id} className="submenu-group">
                      <div className="submenu-title">{s.title}</div>
                      <div className="submenu-items">
                        {s.items.map(i => (
                          <button
                            key={i.id}
                            className={`submenu-link ${activeItemId === i.id ? 'active' : ''}`}
                            onClick={() => onSelectItemFromMenu(t.id, i.id)}
                            aria-current={activeItemId === i.id ? 'page' : undefined}
                          >
                            {i.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
      
      <main 
        id="main-content" 
        className="content"
        tabIndex="-1"
        role="main"
      >
        {renderContent()}
      </main>
    </div>
  )
}

export default App
