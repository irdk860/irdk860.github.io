(function () {
const S = String.raw;
window.COURSES = window.COURSES || {};
window.COURSES.cpp = {
  name: "C++",
  badge: "C++",
  color: "#00599c",
  prism: "cpp",
  runnable: false,
  tryName: "OnlineGDB C++ compiler",
  tryUrl: "https://www.onlinegdb.com/online_c++_compiler",
  starter: "#include <iostream>\n\nint main() {\n    // Write your code here\n\n    return 0;\n}\n",
  intro: S`C++ takes C and adds classes, safer strings, ready-made containers and much more. It's the language behind game engines like Unreal, high-performance software and many desktop apps. It's powerful but strict, so take your time with each lesson. Try code at <a href="https://www.onlinegdb.com/online_c++_compiler">OnlineGDB</a> (set the language to C++17), or install <strong>Visual Studio Community</strong> ("Desktop development with C++"), or VS Code with <code>g++</code>. Compile from a terminal with <code>g++ -std=c++17 main.cpp -o main</code>.`,
  lessons: [
    {
      t: "Your first program", m: 15,
      b: S`<p>Every C++ program starts in <code>main()</code>. Output uses <code>std::cout</code> and the <code>&lt;&lt;</code> operator, which you can chain to print several things in a row.</p>
<ul><li><code>#include &lt;iostream&gt;</code> brings in input/output</li>
<li><code>std::</code> means the name lives in the <em>standard</em> library's namespace</li>
<li><code>"\n"</code> or <code>std::endl</code> ends the line</li>
<li>Statements end with <code>;</code> and blocks use <code>{ }</code></li></ul>
<p>You'll see <code>using namespace std;</code> in many tutorials so you can skip <code>std::</code>. It's fine for tiny programs, but writing <code>std::</code> is the better habit for real projects.</p>`,
      code: S`#include <iostream>

int main() {
    std::cout << "Hello, world!\n";
    std::cout << "6 x 7 = " << 6 * 7 << std::endl;
    return 0;
}`,
      out: S`Hello, world!
6 x 7 = 42`,
      quiz: { q: "What does std:: in std::cout mean?", o: ["cout belongs to the standard library's namespace", "It makes the output faster", "It marks the line as a comment", "It's a type of variable"], a: 0, w: "Namespaces stop names from clashing. Everything in the C++ standard library lives inside the std namespace." },
      task: { p: "Print a short receipt: three items with their prices, then a total line, using chained << operators.", h: "std::cout << \"Pen: \" << 1.5 << \"\\n\"; prints text and a number together.", s: S`#include <iostream>

int main() {
    double pen = 1.50, pad = 2.25, ruler = 0.99;
    std::cout << "Pen:   " << pen << "\n";
    std::cout << "Pad:   " << pad << "\n";
    std::cout << "Ruler: " << ruler << "\n";
    std::cout << "Total: " << pen + pad + ruler << "\n";
    return 0;
}` }
    },
    {
      t: "Variables and input", m: 20,
      b: S`<p>Like C, every variable has a type: <code>int</code>, <code>double</code>, <code>char</code>, <code>bool</code>. C++ adds <code>std::string</code> (from <code>&lt;string&gt;</code>) for text, and it's far easier than C's char arrays.</p>
<ul><li><code>auto</code> lets the compiler work out the type: <code>auto price = 50.0;</code> is a double</li>
<li><code>const</code> makes a value that can't change</li>
<li><code>std::cin &gt;&gt; x;</code> reads input, but only up to the first space</li>
<li><code>std::getline(std::cin, name);</code> reads a whole line, spaces included</li></ul>
<p><strong>Gotcha:</strong> after <code>std::cin &gt;&gt;</code>, a newline is left behind. Call <code>std::getline(std::cin &gt;&gt; std::ws, text)</code> to skip it before a getline.</p>`,
      code: S`#include <iostream>
#include <string>

int main() {
    std::string name;
    int age;
    const double VAT = 0.2;

    std::cout << "Name: ";
    std::getline(std::cin, name);
    std::cout << "Age: ";
    std::cin >> age;

    auto price = 50.0;   // auto makes this a double
    std::cout << "Hi " << name << ", in 10 years you'll be " << age + 10 << "\n";
    std::cout << "Price with VAT: " << price * (1 + VAT) << "\n";
    return 0;
}`,
      out: S`Name: Sam Lee
Age: 17
Hi Sam Lee, in 10 years you'll be 27
Price with VAT: 60`,
      quiz: { q: "The user types Ada Lovelace. What ends up in s?", code: S`std::string s;
std::cin >> s;`, o: ["Ada", "Ada Lovelace", "Lovelace", "Nothing"], a: 0, w: ">> stops reading at whitespace, so s gets \"Ada\". Use std::getline to read the full line." },
      task: { p: "Ask for a circle's radius and print its area to exactly 2 decimal places.", h: "#include <iomanip> and use std::fixed << std::setprecision(2). Area = pi x r x r.", s: S`#include <iostream>
#include <iomanip>

int main() {
    const double PI = 3.14159265358979;
    double radius;
    std::cout << "Radius: ";
    std::cin >> radius;
    std::cout << std::fixed << std::setprecision(2)
              << "Area: " << PI * radius * radius << "\n";
    return 0;
}` }
    },
    {
      t: "Making decisions", m: 20,
      b: S`<p>Decisions use <code>if</code>, <code>else if</code> and <code>else</code>. Join conditions with <code>&amp;&amp;</code> (and), <code>||</code> (or) and <code>!</code> (not).</p>
<ul><li><code>switch</code> works on whole numbers and characters, with <code>break</code> after each case</li>
<li>The ternary operator <code>a &gt; b ? a : b</code> picks between two values</li>
<li><code>bool</code> values print as <code>1</code> and <code>0</code>. Send <code>std::boolalpha</code> to cout first to see <code>true</code> and <code>false</code>.</li></ul>`,
      code: S`#include <iostream>

int main() {
    int hour;
    std::cout << "What hour is it (0-23)? ";
    std::cin >> hour;

    if (hour < 0 || hour > 23) {
        std::cout << "That isn't a real hour!\n";
    } else if (hour < 12) {
        std::cout << "Good morning\n";
    } else if (hour < 18) {
        std::cout << "Good afternoon\n";
    } else {
        std::cout << "Good evening\n";
    }

    bool weekend = true;
    std::cout << std::boolalpha << "Weekend? " << weekend << "\n";
    return 0;
}`,
      out: S`What hour is it (0-23)? 9
Good morning
Weekend? true`,
      quiz: { q: "What is printed?", code: S`std::cout << (5 > 3);`, o: ["1", "true", "5 > 3", "0"], a: 0, w: "5 > 3 is the bool true, and without std::boolalpha cout prints bools as 1 or 0." },
      task: { p: "Rock, paper, scissors: read two players' choices (r, p or s) and print who wins, or that it's a draw.", h: "Read two chars. If they're equal it's a draw; otherwise player 1 wins when (r beats s), (s beats p) or (p beats r).", s: S`#include <iostream>

int main() {
    char p1, p2;
    std::cout << "Player 1 (r/p/s): ";
    std::cin >> p1;
    std::cout << "Player 2 (r/p/s): ";
    std::cin >> p2;

    if (p1 == p2) {
        std::cout << "Draw!\n";
    } else if ((p1 == 'r' && p2 == 's') ||
               (p1 == 's' && p2 == 'p') ||
               (p1 == 'p' && p2 == 'r')) {
        std::cout << "Player 1 wins!\n";
    } else {
        std::cout << "Player 2 wins!\n";
    }
    return 0;
}` }
    },
    {
      t: "Loops", m: 20,
      b: S`<p>C++ has <code>for</code>, <code>while</code> and <code>do ... while</code> loops, plus the <strong>range-based for</strong> loop that visits every item in a container: <code>for (int s : scores)</code>.</p>
<ul><li><code>i -= 3</code> counts down in threes</li>
<li><code>while (std::cin &gt;&gt; value)</code> keeps reading as long as input succeeds, which is a common pattern</li>
<li><code>break</code> leaves a loop; <code>continue</code> skips to the next round</li></ul>`,
      code: S`#include <iostream>

int main() {
    for (int i = 10; i > 0; i -= 3) {
        std::cout << i << " ";
    }
    std::cout << "\n";

    int total = 0, value;
    std::cout << "Enter numbers (0 to finish): ";
    while (std::cin >> value && value != 0) {
        total += value;
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}`,
      out: S`10 7 4 1
Enter numbers (0 to finish): 3 4 5 0
Total: 12`,
      quiz: { q: "What is printed?", code: S`for (int i = 0; i < 10; i += 4) {
    std::cout << i;
}`, o: ["048", "04812", "0123456789", "48"], a: 0, w: "i goes 0, 4, 8. The next value, 12, fails i < 10, so the loop stops. With no spaces the output is 048." },
      task: { p: "Ask for a height n and draw a right-angled triangle of stars, with 1 star on the first row and n on the last.", h: "Use a loop inside a loop: the outer one picks the row, the inner one prints that many stars.", s: S`#include <iostream>

int main() {
    int n;
    std::cout << "Height: ";
    std::cin >> n;
    for (int row = 1; row <= n; row++) {
        for (int star = 0; star < row; star++) {
            std::cout << "*";
        }
        std::cout << "\n";
    }
    return 0;
}` }
    },
    {
      t: "Functions and references", m: 25,
      b: S`<p>Functions work as in C, with some useful extras:</p>
<ul><li><strong>References</strong>: a parameter written <code>int&amp; level</code> refers to the caller's actual variable, so changes stick. No pointers needed.</li>
<li><code>const std::string&amp; name</code> avoids copying big objects while promising not to change them. Use it for strings and containers.</li>
<li><strong>Default arguments</strong>: <code>greeting = "Hello"</code></li>
<li><strong>Overloading</strong>: several functions can share a name if their parameter types differ.</li></ul>`,
      code: S`#include <iostream>
#include <string>

void levelUp(int& level) {      // & = work on the original
    level++;
}

int square(int n) { return n * n; }
double square(double n) { return n * n; }   // overload

void greet(const std::string& name, const std::string& greeting = "Hello") {
    std::cout << greeting << ", " << name << "!\n";
}

int main() {
    int level = 4;
    levelUp(level);
    std::cout << "Level: " << level << "\n";
    std::cout << square(5) << " " << square(1.5) << "\n";
    greet("Mo");
    return 0;
}`,
      out: S`Level: 5
25 2.25
Hello, Mo!`,
      quiz: { q: "What is printed?", code: S`void f(int x) { x = 99; }

int main() {
    int a = 1;
    f(a);
    std::cout << a;
}`, o: ["1", "99", "0", "A compile error"], a: 0, w: "x is a copy of a, so changing it doesn't affect a. Writing void f(int& x) would make it print 99." },
      task: { p: "Write void swapValues(int& a, int& b) that swaps two variables, and test it from main.", h: "Store a in a temporary variable, copy b into a, then copy the temporary into b.", s: S`#include <iostream>

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 3, y = 8;
    swapValues(x, y);
    std::cout << "x = " << x << ", y = " << y << "\n";
    return 0;
}` }
    },
    {
      t: "Vectors", m: 25,
      b: S`<p><code>std::vector</code> (from <code>&lt;vector&gt;</code>) is a resizable array, and it's the container you'll use most.</p>
<ul><li><code>std::vector&lt;int&gt; v = {1, 2, 3};</code> creates one</li>
<li><code>push_back</code> adds to the end, <code>pop_back</code> removes the last item</li>
<li><code>size()</code>, <code>front()</code>, <code>back()</code>, <code>empty()</code></li>
<li><code>v[i]</code> is fast but unchecked; <code>v.at(i)</code> throws an error if i is out of range</li>
<li><code>std::sort(v.begin(), v.end())</code> from <code>&lt;algorithm&gt;</code> sorts it</li></ul>`,
      code: S`#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> scores = {72, 58, 91};
    scores.push_back(66);

    std::sort(scores.begin(), scores.end());

    int total = 0;
    for (int s : scores) {
        std::cout << s << " ";
        total += s;
    }
    std::cout << "\nAverage: " << static_cast<double>(total) / scores.size() << "\n";
    std::cout << "Highest: " << scores.back() << "\n";
    return 0;
}`,
      out: S`58 66 72 91
Average: 71.75
Highest: 91`,
      quiz: { q: "What is printed?", code: S`std::vector<int> v = {1, 2, 3};
v.push_back(4);
v.pop_back();
v.push_back(9);
std::cout << v.size() << v.back();`, o: ["49", "59", "43", "39"], a: 0, w: "{1,2,3} → push 4 → {1,2,3,4} → pop → {1,2,3} → push 9 → {1,2,3,9}. Size 4, last item 9: \"49\"." },
      task: { p: "Read numbers until the user enters 0, storing them in a vector. Then print every number that is above the average.", h: "First loop: push_back each value. Then add them up, divide by size(), and loop again to print the bigger ones.", s: S`#include <iostream>
#include <vector>

int main() {
    std::vector<double> nums;
    double value;
    std::cout << "Enter numbers (0 to finish): ";
    while (std::cin >> value && value != 0) {
        nums.push_back(value);
    }
    if (nums.empty()) return 0;

    double total = 0;
    for (double n : nums) total += n;
    double average = total / nums.size();

    std::cout << "Average: " << average << "\nAbove average:";
    for (double n : nums) {
        if (n > average) std::cout << " " << n;
    }
    std::cout << "\n";
    return 0;
}` }
    },
    {
      t: "Strings", m: 20,
      b: S`<p><code>std::string</code> handles memory for you and comes with lots of helpful methods:</p>
<ul><li><code>length()</code> (or <code>size()</code>) gives the number of characters</li>
<li><code>+</code> joins strings; <code>==</code> compares them properly</li>
<li><code>substr(start, count)</code> cuts out part of a string</li>
<li><code>find("text")</code> returns the position, or <code>std::string::npos</code> if not found</li>
<li><code>s[i]</code> gives a single <code>char</code>; <code>std::toupper</code> from <code>&lt;cctype&gt;</code> changes its case</li></ul>`,
      code: S`#include <iostream>
#include <string>
#include <cctype>

int main() {
    std::string word = "programming";
    std::cout << "Length: " << word.length() << "\n";
    std::cout << "First 7: " << word.substr(0, 7) << "\n";

    std::size_t pos = word.find("gram");
    if (pos != std::string::npos) {
        std::cout << "'gram' found at index " << pos << "\n";
    }

    for (char& c : word) c = std::toupper(static_cast<unsigned char>(c));
    std::cout << word << "\n";
    return 0;
}`,
      out: S`Length: 11
First 7: program
'gram' found at index 3
PROGRAMMING`,
      quiz: { q: "What is printed?", code: S`std::string s = "hello";
std::cout << s.substr(1, 3);`, o: ["ell", "ello", "hel", "el"], a: 0, w: "substr(1, 3) starts at index 1 ('e') and takes 3 characters: \"ell\"." },
      task: { p: "Read a word and say whether it's a palindrome (the same backwards, like \"level\").", h: "Compare the word with a reversed copy: std::string rev(word.rbegin(), word.rend());", s: S`#include <iostream>
#include <string>

int main() {
    std::string word;
    std::cout << "Word: ";
    std::cin >> word;

    std::string reversed(word.rbegin(), word.rend());
    if (word == reversed) {
        std::cout << word << " is a palindrome\n";
    } else {
        std::cout << word << " is not a palindrome\n";
    }
    return 0;
}` }
    },
    {
      t: "Classes", m: 30,
      b: S`<p>A <strong>class</strong> bundles data with the functions that work on it. The key idea is <strong>encapsulation</strong>: keep data <code>private</code> and offer <code>public</code> methods that use it safely.</p>
<ul><li>The <strong>constructor</strong> has the class's name. The <em>initialiser list</em> after the colon sets members directly.</li>
<li>Mark methods that don't change the object as <code>const</code>.</li>
<li>A common style adds <code>_</code> to member names (<code>health_</code>) so they stand out.</li>
<li><code>struct</code> is the same as <code>class</code> except members are public by default.</li></ul>
<p>Note the semicolon after the closing brace of a class. Forgetting it gives confusing errors.</p>`,
      code: S`#include <iostream>
#include <string>

class Player {
public:
    Player(std::string name, int health) : name_(name), health_(health) {}

    void takeDamage(int amount) {
        health_ -= amount;
        if (health_ < 0) health_ = 0;
    }
    bool isAlive() const { return health_ > 0; }
    void show() const {
        std::cout << name_ << ": " << health_ << " HP\n";
    }

private:
    std::string name_;
    int health_;
};

int main() {
    Player hero("Nova", 100);
    hero.takeDamage(35);
    hero.show();
    std::cout << std::boolalpha << "Alive: " << hero.isAlive() << "\n";
    return 0;
}`,
      out: S`Nova: 65 HP
Alive: true`,
      quiz: { q: "What happens if main contains hero.health_ = 500; ?", o: ["A compile error, because health_ is private", "hero's health becomes 500", "It's ignored at run time", "The program crashes"], a: 0, w: "Private members can only be used inside the class. The compiler refuses code outside it that tries to touch health_." },
      task: { p: "Create a Rectangle class with private width and height, a constructor, and public area(), perimeter() and isSquare() methods.", h: "All three methods can be const and return width_ * height_, 2 * (width_ + height_) and width_ == height_.", s: S`#include <iostream>

class Rectangle {
public:
    Rectangle(double w, double h) : width_(w), height_(h) {}
    double area() const { return width_ * height_; }
    double perimeter() const { return 2 * (width_ + height_); }
    bool isSquare() const { return width_ == height_; }
private:
    double width_;
    double height_;
};

int main() {
    Rectangle r(4, 6);
    std::cout << "Area: " << r.area() << "\n";
    std::cout << "Perimeter: " << r.perimeter() << "\n";
    std::cout << std::boolalpha << "Square? " << r.isSquare() << "\n";
    return 0;
}` }
    },
    {
      t: "Pointers, inheritance and smart pointers", m: 35,
      b: S`<p><strong>Pointers</strong> store addresses, as in C: <code>int* p = &amp;x;</code> and <code>*p</code> reads or changes x.</p>
<p><strong>Inheritance</strong> lets classes share a base: <code>class Square : public Shape</code>. Mark base methods <code>virtual</code> so the right child version runs, and <code>= 0</code> makes a method <em>pure virtual</em> (children must provide it). Base classes need a <code>virtual</code> destructor.</p>
<p>To hold different child types in one container you store pointers to the base. Modern C++ avoids raw <code>new</code>/<code>delete</code>, which leak easily, and uses <strong>smart pointers</strong> instead:</p>
<ul><li><code>std::unique_ptr</code> (one owner) made with <code>std::make_unique</code>, which frees memory automatically</li>
<li><code>std::shared_ptr</code> when several things share ownership</li>
<li><code>nullptr</code> means "points at nothing"</li></ul>`,
      code: S`#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;   // pure virtual
};

class Square : public Shape {
public:
    explicit Square(double s) : side(s) {}
    double area() const override { return side * side; }
private:
    double side;
};

class Circle : public Shape {
public:
    explicit Circle(double r) : radius(r) {}
    double area() const override { return 3.14159 * radius * radius; }
private:
    double radius;
};

int main() {
    int x = 5;
    int* p = &x;
    *p = 8;
    std::cout << "x = " << x << "\n";

    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Square>(3));
    shapes.push_back(std::make_unique<Circle>(1));
    for (const auto& s : shapes) {
        std::cout << s->area() << "\n";
    }
    return 0;   // unique_ptr frees the shapes automatically
}`,
      out: S`x = 8
9
3.14159`,
      quiz: { q: "What is the main benefit of std::unique_ptr over raw new and delete?", o: ["It deletes the object automatically when it's no longer owned", "It makes the program run faster", "It lets two objects own the same memory", "It stops the object ever being deleted"], a: 0, w: "When a unique_ptr goes out of scope it deletes what it owns, so you can't forget delete and leak memory. Sharing ownership is shared_ptr's job." },
      task: { p: "Add a Triangle class (base and height, area = 0.5 x base x height) to the example and put one in the shapes vector.", h: "Copy the Square class pattern: inherit publicly from Shape and override area().", s: S`#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
};

class Square : public Shape {
public:
    explicit Square(double s) : side(s) {}
    double area() const override { return side * side; }
private:
    double side;
};

class Triangle : public Shape {
public:
    Triangle(double b, double h) : base(b), height(h) {}
    double area() const override { return 0.5 * base * height; }
private:
    double base;
    double height;
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Square>(3));
    shapes.push_back(std::make_unique<Triangle>(4, 5));
    for (const auto& s : shapes) {
        std::cout << s->area() << "\n";   // 9, then 10
    }
    return 0;
}` }
    },
    {
      t: "Maps and files", m: 25,
      b: S`<p><code>std::map</code> (from <code>&lt;map&gt;</code>) stores key-value pairs in sorted key order, which is ideal for high scores, word counts or settings. <code>std::unordered_map</code> is the same idea, faster but unsorted.</p>
<ul><li><code>m["Ana"] = 1200;</code> adds or updates</li>
<li><code>m.count("Ana")</code> or <code>m.find(...)</code> checks if a key exists. <code>m["x"]</code> on a missing key quietly <em>creates</em> it with a default value.</li>
<li><code>for (const auto&amp; [name, score] : m)</code> loops over pairs (C++17)</li></ul>
<p><strong>Files</strong> (from <code>&lt;fstream&gt;</code>) work just like cout and cin: write with an <code>std::ofstream</code> and <code>&lt;&lt;</code>, read with an <code>std::ifstream</code> and <code>&gt;&gt;</code> or <code>getline</code>.</p>`,
      code: S`#include <iostream>
#include <fstream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> highScores;
    highScores["Ana"] = 1200;
    highScores["Ben"] = 950;
    highScores["Ana"] += 300;

    std::ofstream out("scores.txt");
    for (const auto& [name, score] : highScores) {
        out << name << " " << score << "\n";
    }
    out.close();

    std::ifstream in("scores.txt");
    std::string name;
    int score;
    while (in >> name >> score) {
        std::cout << name << " scored " << score << "\n";
    }
    return 0;
}`,
      out: S`Ana scored 1500
Ben scored 950`,
      quiz: { q: "What does this print?", code: S`std::map<std::string, int> m;
std::cout << m["zed"];`, o: ["0, and \"zed\" is added to the map", "Nothing: it throws an exception", "A random number", "A compile error"], a: 0, w: "operator[] on a missing key inserts it with a default value (0 for int) and returns that. Use m.at(\"zed\") if you want an exception instead." },
      task: { p: "Read a line of text and count how many times each word appears, then print each word with its count.", h: "Use std::getline for the line, std::stringstream (from <sstream>) to split it into words, and counts[word]++.", s: S`#include <iostream>
#include <map>
#include <sstream>
#include <string>

int main() {
    std::string line, word;
    std::cout << "Type a sentence: ";
    std::getline(std::cin, line);

    std::map<std::string, int> counts;
    std::stringstream ss(line);
    while (ss >> word) {
        counts[word]++;
    }
    for (const auto& [w, n] : counts) {
        std::cout << w << ": " << n << "\n";
    }
    return 0;
}` }
    }
  ],
  cans: [
    "Compile C++17 code and understand compiler error messages",
    "Use std::cout, std::cin and std::getline correctly",
    "Write decisions and all kinds of loops, including range-based for",
    "Use references and const references in functions",
    "Store and sort data in std::vector",
    "Manipulate text with std::string methods",
    "Write classes with private data, constructors and const methods",
    "Use inheritance with virtual and override",
    "Manage memory with smart pointers instead of raw new/delete",
    "Use std::map and read and write files"
  ],
  projects: [
    { lv: "Starter", n: "Hangman", d: "Guess a hidden word letter by letter before you run out of lives.", sk: "strings, loops, vectors, functions", ms: ["Show a hidden word as underscores", "Read a letter and reveal matching positions", "Track wrong guesses and lives", "Pick a random word from a vector", "Stop repeated guesses of the same letter", "Draw the hangman in ASCII art"] },
    { lv: "Intermediate", n: "RPG character manager", d: "Create characters with stats and an inventory, battle them, and save the party to a file.", sk: "classes, vectors, maps, files", ms: ["Design a Character class with stats", "Add an inventory using std::vector or std::map", "Write a simple turn-based fight between two characters", "Save and load the party with fstream", "Add Warrior and Mage classes using inheritance", "Use smart pointers to store mixed character types"] },
    { lv: "Stretch", n: "2D game with raylib or SFML", d: "A real windowed game such as Pong, Snake or Breakout, drawn with a graphics library.", sk: "classes, game loop, vectors (plus a library)", ms: ["Install raylib or SFML and open an empty window", "Draw and move a shape with the keyboard", "Add a game loop with update and draw steps", "Add collisions and a score", "Split code into classes (Paddle, Ball, Game)", "Add a start screen, sound and a high score file"] }
  ]
};
})();
