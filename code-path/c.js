(function () {
const S = String.raw;
window.COURSES = window.COURSES || {};
window.COURSES.c = {
  name: "C",
  badge: "C",
  color: "#5b6b7f",
  prism: "c",
  runnable: false,
  tryName: "OnlineGDB C compiler",
  tryUrl: "https://www.onlinegdb.com/online_c_compiler",
  starter: "#include <stdio.h>\n\nint main(void) {\n    // Write your code here\n\n    return 0;\n}\n",
  intro: S`C is the small, fast language that operating systems, microcontrollers and many other languages are built on. It makes you think about how memory really works, which makes every later language easier. C is <strong>compiled</strong>: a compiler turns your <code>.c</code> file into a program before it runs. Paste code into <a href="https://www.onlinegdb.com/online_c_compiler">OnlineGDB</a> to try it now, or install <strong>Code::Blocks</strong> (download the version that includes MinGW) or VS Code with the MinGW-w64 <code>gcc</code> compiler.`,
  lessons: [
    {
      t: "Hello world and compiling", m: 15,
      b: S`<p>Every C program starts running at a function called <code>main</code>. To print text you use <code>printf</code>, which lives in the standard input/output library, so the first line is <code>#include &lt;stdio.h&gt;</code>.</p>
<ul><li>Every statement ends with a semicolon <code>;</code></li>
<li>Curly brackets <code>{ }</code> group code into blocks</li>
<li><code>\n</code> inside a string means "new line"</li>
<li><code>%d</code> in <code>printf</code> is a placeholder for a whole number</li></ul>
<p>From a terminal, compile and run with:<br><code>gcc hello.c -o hello</code> then <code>./hello</code> (or <code>hello.exe</code> on Windows).</p>`,
      code: S`#include <stdio.h>

int main(void) {
    printf("Hello, world!\n");
    printf("2 + 3 = %d\n", 2 + 3);
    return 0;
}`,
      out: S`Hello, world!
2 + 3 = 5`,
      quiz: { q: "What does return 0; at the end of main mean?", o: ["The program finished successfully", "Print the number 0", "Restart the program from the top", "An error happened"], a: 0, w: "main returns a status code to the operating system. 0 means everything went fine; any other number signals a problem." },
      task: { p: "Print your name on one line, then your age on the next using %d.", h: "printf(\"Age: %d\\n\", 17); puts the number where %d is.", s: S`#include <stdio.h>

int main(void) {
    printf("My name is Sam\n");
    printf("I am %d years old\n", 17);
    return 0;
}` }
    },
    {
      t: "Variables, printf and scanf", m: 20,
      b: S`<p>In C you must say what <strong>type</strong> a variable is when you create it:</p>
<ul><li><code>int</code> whole numbers, <code>double</code> decimals, <code>char</code> a single character in single quotes like <code>'M'</code></li>
<li>Format codes for <code>printf</code>: <code>%d</code> int, <code>%f</code> or <code>%.2f</code> double, <code>%c</code> char, <code>%s</code> text</li>
<li><code>scanf</code> reads input. It needs the <em>address</em> of the variable, written with <code>&amp;</code>: <code>scanf("%d", &amp;age);</code>. Read a double with <code>%lf</code>.</li></ul>
<p><strong>Watch out:</strong> dividing two ints gives an int. <code>7 / 2</code> is <code>3</code>, not 3.5. Make one side a double (<code>7.0 / 2</code>) to keep the decimal.</p>`,
      code: S`#include <stdio.h>

int main(void) {
    int age;
    double price = 4.50;
    char grade = 'M';

    printf("Enter your age: ");
    scanf("%d", &age);

    printf("Age: %d, Grade: %c\n", age, grade);
    printf("Price: %.2f\n", price);
    printf("7 / 2 = %d\n", 7 / 2);
    printf("7.0 / 2 = %.1f\n", 7.0 / 2);
    return 0;
}`,
      out: S`Enter your age: 17
Age: 17, Grade: M
Price: 4.50
7 / 2 = 3
7.0 / 2 = 3.5`,
      quiz: { q: "What is printed?", code: S`int x = 9 / 4;
printf("%d", x);`, o: ["2", "2.25", "3", "2.0"], a: 0, w: "9 and 4 are both ints, so C does whole-number division and throws away the remainder: 2." },
      task: { p: "Ask for the length and width of a room in metres (decimals allowed) and print its area to 2 decimal places.", h: "Use double variables, read them with scanf(\"%lf\", &length), and print with %.2f.", s: S`#include <stdio.h>

int main(void) {
    double length, width;
    printf("Length (m): ");
    scanf("%lf", &length);
    printf("Width (m): ");
    scanf("%lf", &width);
    printf("Area: %.2f square metres\n", length * width);
    return 0;
}` }
    },
    {
      t: "Operators and decisions", m: 20,
      b: S`<p>Decisions work like most languages: <code>if</code>, <code>else if</code>, <code>else</code>, with the condition in round brackets.</p>
<ul><li>Logic: <code>&amp;&amp;</code> (and), <code>||</code> (or), <code>!</code> (not)</li>
<li><code>%</code> gives the remainder: <code>10 % 3</code> is <code>1</code>. It's handy for odd/even checks.</li>
<li><code>switch</code> compares one value against exact cases. Don't forget <code>break</code>, or it falls through into the next case.</li>
<li>C has no true/false keywords by default: <strong>0 means false</strong> and any other number means true.</li></ul>
<p><strong>Classic bug:</strong> <code>=</code> assigns and <code>==</code> compares. <code>if (x = 0)</code> sets x to 0 and is always false.</p>`,
      code: S`#include <stdio.h>

int main(void) {
    int number;
    printf("Enter a number: ");
    scanf("%d", &number);

    if (number % 2 == 0) {
        printf("%d is even\n", number);
    } else {
        printf("%d is odd\n", number);
    }

    switch (number) {
        case 1:  printf("One!\n"); break;
        case 2:  printf("Two!\n"); break;
        default: printf("Something else\n");
    }
    return 0;
}`,
      out: S`Enter a number: 2
2 is even
Two!`,
      quiz: { q: "What is printed?", code: S`int a = 5;
if (a = 0) {
    printf("zero");
} else {
    printf("not zero");
}`, o: ["zero", "not zero", "A compile error", "Nothing"], a: 1, w: "a = 0 is an assignment, not a comparison. It sets a to 0 and the expression's value is 0, which C treats as false, so the else branch runs." },
      task: { p: "Ask for a year and say whether it is a leap year. Leap years divide by 4, except years that divide by 100 unless they also divide by 400.", h: "(year % 4 == 0 && year % 100 != 0) || year % 400 == 0", s: S`#include <stdio.h>

int main(void) {
    int year;
    printf("Year: ");
    scanf("%d", &year);

    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
        printf("%d is a leap year\n", year);
    } else {
        printf("%d is not a leap year\n", year);
    }
    return 0;
}` }
    },
    {
      t: "Loops", m: 20,
      b: S`<p>C has three loops:</p>
<ul><li><code>for (start; condition; update)</code>: best when you know how many times to repeat</li>
<li><code>while (condition)</code>: checks first, so it might run zero times</li>
<li><code>do { ... } while (condition);</code>: always runs at least once, which is perfect for "ask until the answer is right"</li></ul>
<p><code>i++</code> adds 1 to i; <code>total += i</code> is short for <code>total = total + i</code>. <code>break</code> exits a loop and <code>continue</code> skips to the next round.</p>`,
      code: S`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\n");

    int guess;
    do {
        printf("Guess the number (1-10): ");
        scanf("%d", &guess);
    } while (guess != 7);
    printf("Correct!\n");
    return 0;
}`,
      out: S`1 2 3 4 5
Guess the number (1-10): 4
Guess the number (1-10): 7
Correct!`,
      quiz: { q: "What is printed?", code: S`int total = 0;
for (int i = 0; i < 4; i++) {
    total += i;
}
printf("%d", total);`, o: ["6", "10", "4", "3"], a: 0, w: "i takes the values 0, 1, 2 and 3 (it stops before 4). 0 + 1 + 2 + 3 = 6." },
      task: { p: "Ask for a number n. Print the sum of all whole numbers from 1 to n, and n factorial (1 x 2 x ... x n).", h: "Use one for loop. Store the factorial in a long long (printed with %lld) because it grows very fast.", s: S`#include <stdio.h>

int main(void) {
    int n;
    printf("n: ");
    scanf("%d", &n);

    int sum = 0;
    long long factorial = 1;
    for (int i = 1; i <= n; i++) {
        sum += i;
        factorial *= i;
    }
    printf("Sum: %d\n", sum);
    printf("Factorial: %lld\n", factorial);
    return 0;
}` }
    },
    {
      t: "Functions", m: 20,
      b: S`<p>Functions split a program into named, reusable pieces. A function has a <strong>return type</strong>, a name and a list of parameters: <code>double average(int a, int b)</code>. Use <code>void</code> when it returns nothing.</p>
<ul><li>C reads files top to bottom. If you use a function before defining it, add a <strong>prototype</strong> (just the first line plus <code>;</code>) above <code>main</code>.</li>
<li>Arguments are <strong>copied</strong> into parameters (pass by value). Changing a parameter doesn't change the caller's variable. Pointers, coming soon, get around this.</li></ul>`,
      code: S`#include <stdio.h>

double average(int a, int b);   /* prototype */

void print_line(int length) {
    for (int i = 0; i < length; i++) printf("-");
    printf("\n");
}

int main(void) {
    print_line(20);
    printf("Average: %.1f\n", average(7, 10));
    print_line(20);
    return 0;
}

double average(int a, int b) {
    return (a + b) / 2.0;
}`,
      out: S`--------------------
Average: 8.5
--------------------`,
      quiz: { q: "What is printed?", code: S`void add_one(int n) {
    n = n + 1;
}

int main(void) {
    int x = 5;
    add_one(x);
    printf("%d", x);
    return 0;
}`, o: ["5", "6", "0", "A compile error"], a: 0, w: "add_one receives a copy of x. It changes the copy, not x itself, so x is still 5." },
      task: { p: "Write a function int max_of_three(int a, int b, int c) that returns the biggest value. Test it from main.", h: "Start with int biggest = a; then compare b and c against it.", s: S`#include <stdio.h>

int max_of_three(int a, int b, int c) {
    int biggest = a;
    if (b > biggest) biggest = b;
    if (c > biggest) biggest = c;
    return biggest;
}

int main(void) {
    printf("%d\n", max_of_three(4, 19, 7));
    printf("%d\n", max_of_three(-3, -8, -1));
    return 0;
}` }
    },
    {
      t: "Arrays", m: 20,
      b: S`<p>An <strong>array</strong> holds a fixed number of values of the same type: <code>int scores[5];</code></p>
<ul><li>Indexes run from <code>0</code> to <code>size - 1</code>.</li>
<li>You can fill it when you create it: <code>int a[3] = {4, 8, 15};</code></li>
<li><code>sizeof(arr) / sizeof(arr[0])</code> works out how many elements it has (only where the array was declared).</li>
<li>C does <strong>not</strong> check that an index is in range. Reading past the end gives garbage or a crash, so always keep your loops inside the bounds.</li></ul>`,
      code: S`#include <stdio.h>

int main(void) {
    int scores[5] = {67, 82, 45, 90, 73};
    int n = sizeof(scores) / sizeof(scores[0]);
    int total = 0, best = scores[0];

    for (int i = 0; i < n; i++) {
        total += scores[i];
        if (scores[i] > best) best = scores[i];
    }
    printf("Average: %.1f\n", (double) total / n);
    printf("Best: %d\n", best);
    return 0;
}`,
      out: S`Average: 71.4
Best: 90`,
      quiz: { q: "What does this print?", code: S`int a[3] = {4, 8, 15};
printf("%d", a[3]);`, o: ["15", "0", "Anything: it's undefined behaviour", "A compile error"], a: 2, w: "The valid indexes are 0, 1 and 2. a[3] reads memory past the end of the array. C won't stop you, and the result is unpredictable." },
      task: { p: "Read 5 temperatures into an array, then print them in reverse order.", h: "Fill the array with a loop from 0 to 4, then print with a loop from 4 down to 0.", s: S`#include <stdio.h>

int main(void) {
    double temps[5];
    for (int i = 0; i < 5; i++) {
        printf("Temperature %d: ", i + 1);
        scanf("%lf", &temps[i]);
    }
    for (int i = 4; i >= 0; i--) {
        printf("%.1f\n", temps[i]);
    }
    return 0;
}` }
    },
    {
      t: "Strings", m: 25,
      b: S`<p>C has no string type. A string is an <strong>array of <code>char</code></strong> that ends with a hidden <code>'\0'</code> character marking the end, so <code>"code"</code> needs 5 bytes.</p>
<ul><li>Include <code>&lt;string.h&gt;</code> for <code>strlen</code> (length), <code>strcpy</code> (copy), <code>strcat</code> (join) and <code>strcmp</code> (compare).</li>
<li>Never compare strings with <code>==</code>. Use <code>strcmp(a, b) == 0</code>.</li>
<li><code>scanf("%s")</code> stops at a space. <code>fgets</code> reads a whole line safely, but keeps the newline, which you can remove.</li>
<li>Always make the array big enough for the text plus the <code>'\0'</code>.</li></ul>`,
      code: S`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    printf("Enter your name: ");
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\n")] = '\0';   /* remove the newline */

    printf("Hello, %s! Your name has %zu letters.\n", name, strlen(name));

    if (strcmp(name, "Ada") == 0) {
        printf("Same name as Ada Lovelace!\n");
    }
    return 0;
}`,
      out: S`Enter your name: Ada
Hello, Ada! Your name has 3 letters.
Same name as Ada Lovelace!`,
      quiz: { q: "How many bytes does this array take up?", code: S`char word[] = "code";`, o: ["4", "5", "8", "1"], a: 1, w: "Four letters plus the '\\0' terminator that C adds to every string literal: 5 bytes." },
      task: { p: "Read a line of text and count how many vowels (a, e, i, o, u) it contains, upper or lower case.", h: "Loop until text[i] == '\\0'. tolower() from <ctype.h> lets you check lower case only.", s: S`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char text[200];
    printf("Type a sentence: ");
    fgets(text, sizeof(text), stdin);

    int vowels = 0;
    for (int i = 0; text[i] != '\0'; i++) {
        char c = tolower((unsigned char) text[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            vowels++;
        }
    }
    printf("Vowels: %d\n", vowels);
    return 0;
}` }
    },
    {
      t: "Pointers", m: 30,
      b: S`<p>Every variable lives at an <strong>address</strong> in memory. A <strong>pointer</strong> is a variable that stores an address.</p>
<ul><li><code>&amp;x</code> means "the address of x"</li>
<li><code>int *p = &amp;x;</code> makes p point to x</li>
<li><code>*p</code> means "the value at the address in p" (called dereferencing). <code>*p = 10;</code> changes x.</li>
<li>Passing a pointer lets a function change the caller's variables, which is how <code>scanf</code> works.</li>
<li>An array's name acts like a pointer to its first element.</li>
<li>A pointer that points nowhere should be <code>NULL</code>. Dereferencing NULL crashes the program.</li></ul>`,
      code: S`#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 3, y = 9;
    int *p = &x;

    printf("x = %d, stored at %p\n", *p, (void *) p);
    *p = 10;              /* changes x through the pointer */
    printf("x is now %d\n", x);

    swap(&x, &y);
    printf("After swap: x = %d, y = %d\n", x, y);
    return 0;
}`,
      out: S`x = 3, stored at 0x7ffc9a3c1b4c   (address will differ)
x is now 10
After swap: x = 9, y = 10`,
      quiz: { q: "What is printed?", code: S`int n = 4;
int *p = &n;
*p = *p * 3;
printf("%d", n);`, o: ["12", "4", "A memory address", "7"], a: 0, w: "p points at n, so *p * 3 reads n (4), multiplies by 3, and stores 12 back into n." },
      task: { p: "Write void min_max(int arr[], int len, int *min, int *max) that finds the smallest and largest values and sends both back through the pointers.", h: "Start both at arr[0]. Inside the loop, update *min and *max. Call it with min_max(nums, 5, &lo, &hi).", s: S`#include <stdio.h>

void min_max(int arr[], int len, int *min, int *max) {
    *min = arr[0];
    *max = arr[0];
    for (int i = 1; i < len; i++) {
        if (arr[i] < *min) *min = arr[i];
        if (arr[i] > *max) *max = arr[i];
    }
}

int main(void) {
    int nums[5] = {12, 4, 27, 9, 15};
    int lo, hi;
    min_max(nums, 5, &lo, &hi);
    printf("Smallest: %d, largest: %d\n", lo, hi);
    return 0;
}` }
    },
    {
      t: "Structs", m: 25,
      b: S`<p>A <strong>struct</strong> groups related variables into one new type, like a record. It's the closest C gets to an object.</p>
<ul><li><code>typedef struct { ... } Player;</code> lets you write <code>Player hero;</code></li>
<li>Use a dot to reach a field: <code>hero.level</code></li>
<li>With a pointer to a struct, use an arrow: <code>p-&gt;health</code> (short for <code>(*p).health</code>)</li>
<li>Pass big structs by pointer so functions can change them and avoid copying.</li>
<li>You can make arrays of structs: <code>Player team[4];</code></li></ul>`,
      code: S`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[30];
    int level;
    float health;
} Player;

void heal(Player *p, float amount) {
    p->health += amount;
    if (p->health > 100) p->health = 100;
}

int main(void) {
    Player hero;
    strcpy(hero.name, "Kai");
    hero.level = 3;
    hero.health = 55.0f;

    heal(&hero, 60);
    printf("%s (level %d) has %.0f HP\n", hero.name, hero.level, hero.health);
    return 0;
}`,
      out: S`Kai (level 3) has 100 HP`,
      quiz: { q: "p is a pointer to a Player struct. Which line reads its level?", o: ["p->level", "p.level", "*p.level", "&p.level"], a: 0, w: "The arrow follows the pointer and then picks the field. *p.level fails because the dot binds before the *; you'd need (*p).level." },
      task: { p: "Make a Book struct with a title, author and year. Create an array of 3 books and print only the ones published after 2000.", h: "Initialise the array with { {\"Title\", \"Author\", 2005}, ... } and loop over it checking books[i].year > 2000.", s: S`#include <stdio.h>

typedef struct {
    char title[60];
    char author[40];
    int year;
} Book;

int main(void) {
    Book books[3] = {
        {"The Hobbit", "J. R. R. Tolkien", 1937},
        {"Coraline", "Neil Gaiman", 2002},
        {"Wonder", "R. J. Palacio", 2012}
    };

    for (int i = 0; i < 3; i++) {
        if (books[i].year > 2000) {
            printf("%s by %s (%d)\n", books[i].title, books[i].author, books[i].year);
        }
    }
    return 0;
}` }
    },
    {
      t: "Dynamic memory and files", m: 30,
      b: S`<p>Arrays have a fixed size, but sometimes you only find out how much space you need while the program runs.</p>
<ul><li><code>malloc(n * sizeof(int))</code> from <code>&lt;stdlib.h&gt;</code> borrows memory from the heap and returns a pointer to it.</li>
<li>Always check the result isn't <code>NULL</code>, and give the memory back with <code>free()</code> when you're done. Forgetting causes a <strong>memory leak</strong>.</li>
<li><code>realloc</code> grows or shrinks a block you already have.</li></ul>
<p><strong>Files:</strong> <code>fopen("name.txt", "w")</code> opens for writing (<code>"r"</code> read, <code>"a"</code> append) and returns a <code>FILE *</code>, or NULL if it fails. Write with <code>fprintf</code>, read with <code>fscanf</code> or <code>fgets</code>, and finish with <code>fclose</code>.</p>`,
      code: S`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    printf("How many numbers? ");
    if (scanf("%d", &n) != 1 || n <= 0) return 1;

    int *nums = malloc(n * sizeof(int));
    if (nums == NULL) {
        printf("Out of memory\n");
        return 1;
    }
    for (int i = 0; i < n; i++) nums[i] = (i + 1) * (i + 1);

    FILE *f = fopen("squares.txt", "w");
    if (f == NULL) { free(nums); return 1; }
    for (int i = 0; i < n; i++) fprintf(f, "%d\n", nums[i]);
    fclose(f);

    printf("Saved %d squares to squares.txt\n", n);
    free(nums);
    return 0;
}`,
      out: S`How many numbers? 4
Saved 4 squares to squares.txt`,
      quiz: { q: "A long-running program calls malloc again and again but never calls free. What happens?", o: ["It leaks memory and uses more and more over time", "It won't compile", "The memory is freed automatically each time", "It crashes on the first call"], a: 0, w: "C has no garbage collector. Memory from malloc stays reserved until you free it, so the program's memory use keeps growing." },
      task: { p: "Open squares.txt (made by the example), read every number in it and print the total.", h: "while (fscanf(f, \"%d\", &value) == 1) keeps reading until there are no more numbers.", s: S`#include <stdio.h>

int main(void) {
    FILE *f = fopen("squares.txt", "r");
    if (f == NULL) {
        printf("Couldn't open squares.txt - run the example first\n");
        return 1;
    }
    int value, total = 0;
    while (fscanf(f, "%d", &value) == 1) {
        total += value;
    }
    fclose(f);
    printf("Total: %d\n", total);
    return 0;
}` }
    }
  ],
  cans: [
    "Compile and run a C program, and fix compiler errors",
    "Choose the right type (int, double, char) and format code",
    "Read input with scanf and fgets",
    "Use if, switch and all three kinds of loop",
    "Write functions with prototypes and explain pass by value",
    "Work with arrays and C strings without going out of bounds",
    "Explain what & and * do and use pointers in functions",
    "Group data in structs and use -> with pointers",
    "Allocate memory with malloc and always free it",
    "Save and load data with fopen, fprintf and fscanf"
  ],
  projects: [
    { lv: "Starter", n: "Number guessing game", d: "The computer picks a random number and gives higher/lower hints, counting your attempts.", sk: "variables, loops, if, rand()", ms: ["Pick a fixed secret number and compare one guess", "Loop until the guess is correct", "Give 'higher' and 'lower' hints", "Use srand(time(NULL)) and rand() for a random number", "Count attempts and limit them to 7", "Offer to play again"] },
    { lv: "Intermediate", n: "Student grade manager", d: "A menu-driven program to add students, record marks, show averages and save to a file.", sk: "structs, arrays, functions, files", ms: ["Design a Student struct (name, 3 marks)", "Write a menu with a switch: add, list, average, quit", "Store up to 30 students in an array", "Write one function per menu option", "Save to and load from a text file", "Sort students by average mark"] },
    { lv: "Stretch", n: "Game of Life", d: "Conway's cellular simulation in the terminal: cells live or die based on their neighbours.", sk: "2D arrays, functions, careful logic", ms: ["Make a 20x40 grid of 0s and 1s and print it", "Write count_neighbours(grid, row, col)", "Build the next generation in a second grid", "Run 100 generations with a short pause", "Load a starting pattern from a file", "Let the user choose grid size with malloc"] }
  ]
};
})();
