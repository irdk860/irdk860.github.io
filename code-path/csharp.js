(function () {
const S = String.raw;
window.COURSES = window.COURSES || {};
window.COURSES.csharp = {
  name: "C#",
  badge: "C#",
  color: "#7a3fa8",
  prism: "csharp",
  runnable: false,
  tryName: ".NET Fiddle",
  tryUrl: "https://dotnetfiddle.net/",
  starter: "// Write your code here\n",
  intro: S`C# ("C sharp") is Microsoft's modern, object-oriented language. It powers Windows apps, websites (ASP.NET) and the Unity game engine, so it's a great pick if you want to make games. Try code instantly at <a href="https://dotnetfiddle.net/">.NET Fiddle</a>. To work locally, install the free <strong>.NET SDK</strong> and either <strong>Visual Studio Community</strong> or VS Code with the C# Dev Kit, then run <code>dotnet new console -n MyApp</code> and <code>dotnet run</code>. The examples use <em>top-level statements</em> (.NET 6 and later), so you can write code straight into <code>Program.cs</code>.`,
  lessons: [
    {
      t: "Your first program", m: 15,
      b: S`<p>In a new .NET console project, <code>Program.cs</code> can contain just the statements you want to run. Each one ends with a semicolon.</p>
<ul><li><code>Console.WriteLine(...)</code> prints and then moves to a new line</li>
<li><code>Console.Write(...)</code> prints without the new line</li>
<li><code>//</code> starts a comment</li></ul>
<p>Older tutorials (and some colleges) wrap everything in <code>class Program { static void Main() { ... } }</code>. That's the same program written the long way. Both work.</p>`,
      code: S`// Program.cs
Console.WriteLine("Hello, world!");
Console.WriteLine("I am learning C#.");
Console.WriteLine(6 * 7);`,
      out: S`Hello, world!
I am learning C#.
42`,
      quiz: { q: "What's the difference between Console.Write and Console.WriteLine?", o: ["WriteLine adds a new line after the text", "Write is faster but can only print text", "WriteLine prints to a file", "There is no difference"], a: 0, w: "Write leaves the cursor on the same line, so the next output carries on from there. WriteLine moves to the next line." },
      task: { p: "Print a three-line name badge: a border line, your name, then another border line.", h: "Three Console.WriteLine calls. A border can just be a string of = signs.", s: S`Console.WriteLine("=================");
Console.WriteLine("  Hi, I'm Sam!");
Console.WriteLine("=================");` }
    },
    {
      t: "Variables and types", m: 20,
      b: S`<p>C# is <strong>statically typed</strong>: every variable has a fixed type, checked before the program runs, which catches many mistakes early.</p>
<ul><li><code>int</code> whole numbers, <code>double</code> decimals, <code>decimal</code> money (add <code>m</code>: <code>9.99m</code>)</li>
<li><code>bool</code> true/false, <code>char</code> one character <code>'A'</code>, <code>string</code> text <code>"Hi"</code></li>
<li><code>var</code> lets the compiler work out the type from the value</li>
<li><code>const</code> makes a value that can never change</li></ul>
<p><strong>String interpolation:</strong> put <code>$</code> before a string and drop values in with <code>{ }</code>. Add a format after a colon, e.g. <code>{height:F1}</code> for 1 decimal place.</p>`,
      code: S`string name = "Morgan";
int age = 18;
double height = 1.68;
decimal price = 9.99m;
bool hasPass = true;
var city = "Leeds";   // the compiler works out this is a string

Console.WriteLine($"{name} is {age} and lives in {city}.");
Console.WriteLine($"Two tickets cost {price * 2}");
Console.WriteLine($"Height: {height:F1} m, has pass: {hasPass}");`,
      out: S`Morgan is 18 and lives in Leeds.
Two tickets cost 19.98
Height: 1.7 m, has pass: True`,
      quiz: { q: "What is printed?", code: S`int a = 7;
int b = 2;
Console.WriteLine(a / b);`, o: ["3", "3.5", "4", "3.0"], a: 0, w: "Both are ints, so C# does whole-number division and drops the remainder. Write (double)a / b to get 3.5." },
      task: { p: "Store a temperature in Celsius and print it in Fahrenheit to 1 decimal place (F = C x 9 / 5 + 32).", h: "Use double so the division keeps decimals, and format with {f:F1}.", s: S`double celsius = 21;
double fahrenheit = celsius * 9 / 5 + 32;
Console.WriteLine($"{celsius} C is {fahrenheit:F1} F");` }
    },
    {
      t: "Input and parsing", m: 20,
      b: S`<p><code>Console.ReadLine()</code> waits for the user to type a line and press Enter. It returns a <code>string</code> (or <code>null</code> if input ends, which is why you'll see <code>?? ""</code> used as a fallback).</p>
<ul><li><code>int.Parse(text)</code> converts text to a number but <strong>throws an exception</strong> if the text isn't a number.</li>
<li><code>int.TryParse(text, out int n)</code> is safer: it returns <code>true</code> or <code>false</code> and puts the number in <code>n</code> if it worked.</li>
<li><code>double.Parse</code> / <code>double.TryParse</code> work the same way for decimals.</li></ul>`,
      code: S`Console.Write("What is your name? ");
string name = Console.ReadLine() ?? "";

Console.Write("How many hours did you study this week? ");
if (int.TryParse(Console.ReadLine(), out int hours))
{
    Console.WriteLine($"Nice work, {name}! That's {hours * 60} minutes.");
}
else
{
    Console.WriteLine("That wasn't a whole number.");
}`,
      out: S`What is your name? Sam
How many hours did you study this week? 5
Nice work, Sam! That's 300 minutes.`,
      quiz: { q: "What does this do?", code: S`bool ok = int.TryParse("12a", out int n);`, o: ["ok is false and n is 0", "ok is true and n is 12", "It throws a FormatException", "ok is true and n is 0"], a: 0, w: "\"12a\" isn't a valid whole number, so TryParse returns false and sets n to the default value, 0. It never throws." },
      task: { p: "Ask for two numbers. If either isn't a valid number, ask again. Then print the larger one.", h: "while (!double.TryParse(Console.ReadLine(), out a)) { ... } repeats until the parse succeeds. Math.Max(a, b) gives the larger.", s: S`double a, b;

Console.Write("First number: ");
while (!double.TryParse(Console.ReadLine(), out a))
    Console.Write("Not a number, try again: ");

Console.Write("Second number: ");
while (!double.TryParse(Console.ReadLine(), out b))
    Console.Write("Not a number, try again: ");

Console.WriteLine($"The larger number is {Math.Max(a, b)}");` }
    },
    {
      t: "Making decisions", m: 20,
      b: S`<p>Use <code>if</code>, <code>else if</code> and <code>else</code> with conditions in round brackets. Combine conditions with <code>&amp;&amp;</code> (and), <code>||</code> (or) and <code>!</code> (not).</p>
<ul><li>The <strong>ternary operator</strong> picks between two values in one line: <code>condition ? valueIfTrue : valueIfFalse</code></li>
<li>A <strong>switch expression</strong> maps a value to a result neatly. <code>_</code> means "anything else".</li>
<li>If a branch has only one line, the curly brackets are optional, but using them avoids mistakes when you add lines later.</li></ul>`,
      code: S`Console.Write("Enter your score: ");
int score = int.Parse(Console.ReadLine() ?? "0");

if (score >= 70)
    Console.WriteLine("Distinction");
else if (score >= 50)
    Console.WriteLine("Merit");
else
    Console.WriteLine("Keep practising");

string day = "Sat";
string type = day switch
{
    "Sat" or "Sun" => "Weekend",
    _ => "Weekday"
};
Console.WriteLine(type);`,
      out: S`Enter your score: 64
Merit
Weekend`,
      quiz: { q: "What is stored in r?", code: S`int x = 8;
string r = x > 5 ? "big" : "small";`, o: ["\"big\"", "\"small\"", "true", "A compile error"], a: 0, w: "x > 5 is true, so the ternary picks the value before the colon: \"big\"." },
      task: { p: "Make a calculator: read two numbers and an operator (+, -, * or /) and print the result. Show an error message for division by zero or an unknown operator.", h: "Use a switch statement on the operator string, with a case for each symbol and a default.", s: S`Console.Write("First number: ");
double a = double.Parse(Console.ReadLine() ?? "0");
Console.Write("Operator (+ - * /): ");
string op = Console.ReadLine() ?? "";
Console.Write("Second number: ");
double b = double.Parse(Console.ReadLine() ?? "0");

switch (op)
{
    case "+": Console.WriteLine(a + b); break;
    case "-": Console.WriteLine(a - b); break;
    case "*": Console.WriteLine(a * b); break;
    case "/":
        if (b == 0) Console.WriteLine("Can't divide by zero");
        else Console.WriteLine(a / b);
        break;
    default: Console.WriteLine("Unknown operator"); break;
}` }
    },
    {
      t: "Loops", m: 20,
      b: S`<p>C# has four loops:</p>
<ul><li><code>for (int i = 0; i &lt; 5; i++)</code> counts a set number of times</li>
<li><code>foreach (var item in collection)</code> visits every item in an array or list, and is the easiest to read</li>
<li><code>while (condition)</code> repeats while something is true</li>
<li><code>do { } while (condition);</code> always runs at least once</li></ul>
<p><code>break</code> exits a loop early and <code>continue</code> jumps to the next round. <code>lives--</code> takes 1 away.</p>`,
      code: S`for (int i = 1; i <= 5; i++)
{
    Console.WriteLine($"{i} x 3 = {i * 3}");
}

string[] hobbies = { "chess", "football", "coding" };
foreach (string hobby in hobbies)
{
    Console.WriteLine($"I like {hobby}");
}

int lives = 3;
while (lives > 0)
{
    Console.WriteLine($"Lives left: {lives}");
    lives--;
}`,
      out: S`1 x 3 = 3
2 x 3 = 6
3 x 3 = 9
4 x 3 = 12
5 x 3 = 15
I like chess
I like football
I like coding
Lives left: 3
Lives left: 2
Lives left: 1`,
      quiz: { q: "What is printed?", code: S`int i = 10;
do
{
    Console.Write(i);
    i++;
} while (i < 5);`, o: ["10", "Nothing", "1234", "It loops forever"], a: 0, w: "A do-while runs its body once before checking. It prints 10, then 11 < 5 is false, so it stops." },
      task: { p: "FizzBuzz: print the numbers 1 to 30, but print \"Fizz\" for multiples of 3, \"Buzz\" for multiples of 5 and \"FizzBuzz\" for multiples of both.", h: "Check the 'both' case first (i % 15 == 0), otherwise it gets caught by the Fizz branch.", s: S`for (int i = 1; i <= 30; i++)
{
    if (i % 15 == 0) Console.WriteLine("FizzBuzz");
    else if (i % 3 == 0) Console.WriteLine("Fizz");
    else if (i % 5 == 0) Console.WriteLine("Buzz");
    else Console.WriteLine(i);
}` }
    },
    {
      t: "Methods", m: 20,
      b: S`<p>A <strong>method</strong> is C#'s name for a function. It declares what it returns (<code>void</code> for nothing), its name, and its parameters with types.</p>
<ul><li>Names use PascalCase: <code>CalculateTotal</code></li>
<li>Parameters can have defaults: <code>string greeting = "Hello"</code></li>
<li>A one-line method can use <code>=&gt;</code>: <code>static int Square(int n) =&gt; n * n;</code></li>
<li><strong>Overloading:</strong> two methods can share a name if their parameters differ</li></ul>
<p>With top-level statements you can declare <code>static</code> methods underneath your main code and call them from above.</p>`,
      code: S`Greet("Ash");
Greet("Bea", "Welcome back");
Console.WriteLine(Average(new[] { 4, 8, 9 }));

static double Average(int[] numbers)
{
    int total = 0;
    foreach (int n in numbers) total += n;
    return (double)total / numbers.Length;
}

static void Greet(string name, string greeting = "Hello")
{
    Console.WriteLine($"{greeting}, {name}!");
}`,
      out: S`Hello, Ash!
Welcome back, Bea!
7`,
      quiz: { q: "What does Square(Square(2)) return?", code: S`static int Square(int n) => n * n;`, o: ["16", "8", "4", "256"], a: 0, w: "The inner call gives Square(2) = 4, then the outer call gives Square(4) = 16." },
      task: { p: "Write a method IsPrime(int n) that returns true if n is prime. Use it to print every prime number up to 50.", h: "Numbers below 2 aren't prime. Otherwise, try dividing by every i from 2 while i * i <= n; if any divides exactly, it isn't prime.", s: S`for (int n = 1; n <= 50; n++)
{
    if (IsPrime(n)) Console.Write($"{n} ");
}
Console.WriteLine();

static bool IsPrime(int n)
{
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++)
    {
        if (n % i == 0) return false;
    }
    return true;
}` }
    },
    {
      t: "Arrays, lists and dictionaries", m: 25,
      b: S`<p>C# gives you several ways to store many values:</p>
<ul><li><strong>Arrays</strong> have a fixed size: <code>int[] scores = { 72, 85, 60 };</code> with <code>.Length</code></li>
<li><strong><code>List&lt;T&gt;</code></strong> grows and shrinks: <code>Add</code>, <code>Remove</code> (by value), <code>RemoveAt</code> (by index), <code>Contains</code>, <code>Sort</code> and <code>.Count</code></li>
<li><strong><code>Dictionary&lt;TKey, TValue&gt;</code></strong> looks values up by key, like a phone book</li></ul>
<p>The <code>&lt;T&gt;</code> part says what type the collection holds, e.g. <code>List&lt;string&gt;</code>. Indexes start at 0.</p>`,
      code: S`int[] scores = { 72, 85, 60 };
Console.WriteLine($"First score: {scores[0]}, count: {scores.Length}");

List<string> tasks = new List<string>();
tasks.Add("Finish homework");
tasks.Add("Practise C#");
tasks.Add("Walk the dog");
tasks.Remove("Walk the dog");

for (int i = 0; i < tasks.Count; i++)
{
    Console.WriteLine($"{i + 1}. {tasks[i]}");
}

Dictionary<string, int> stock = new() { ["apples"] = 5, ["pears"] = 2 };
stock["apples"] += 3;
int apples = stock["apples"];
Console.WriteLine($"Apples in stock: {apples}");`,
      out: S`First score: 72, count: 3
1. Finish homework
2. Practise C#
Apples in stock: 8`,
      quiz: { q: "What is printed?", code: S`var list = new List<int> { 3, 1, 2 };
list.Add(5);
list.Remove(1);
Console.WriteLine(list.Count);`, o: ["3", "4", "2", "5"], a: 0, w: "After Add the list is {3, 1, 2, 5}. Remove(1) removes the value 1 (not index 1), leaving {3, 2, 5}: three items." },
      task: { p: "Read names from the user until they press Enter on an empty line. Then print how many there are, and the names in alphabetical order.", h: "Loop with while (true), break when string.IsNullOrWhiteSpace(name), call names.Sort() at the end.", s: S`var names = new List<string>();
while (true)
{
    Console.Write("Name (blank to finish): ");
    string? name = Console.ReadLine();
    if (string.IsNullOrWhiteSpace(name)) break;
    names.Add(name.Trim());
}

names.Sort();
Console.WriteLine($"You entered {names.Count} names:");
foreach (string n in names) Console.WriteLine(n);` }
    },
    {
      t: "Classes and objects", m: 30,
      b: S`<p>A <strong>class</strong> is a blueprint for objects that combine data and behaviour. Almost everything in C#, and every script in Unity, is a class.</p>
<ul><li><strong>Properties</strong> like <code>public decimal Balance { get; private set; }</code> can be read from outside, but only changed from inside the class. This is called <em>encapsulation</em>.</li>
<li>A <strong>constructor</strong> has the same name as the class and sets up a new object.</li>
<li><code>new BankAccount("Lee", 50m)</code> creates an object.</li>
<li><code>public</code> members can be used anywhere; <code>private</code> ones only inside the class.</li></ul>
<p>In a top-level program, put your class declarations at the bottom of the file, or in their own file.</p>`,
      code: S`var account = new BankAccount("Lee", 50m);
account.Deposit(25m);
account.Withdraw(100m);
Console.WriteLine($"{account.Owner} has {account.Balance:F2}");

class BankAccount
{
    public string Owner { get; }
    public decimal Balance { get; private set; }

    public BankAccount(string owner, decimal startingBalance)
    {
        Owner = owner;
        Balance = startingBalance;
    }

    public void Deposit(decimal amount) => Balance += amount;

    public bool Withdraw(decimal amount)
    {
        if (amount > Balance)
        {
            Console.WriteLine("Not enough money!");
            return false;
        }
        Balance -= amount;
        return true;
    }
}`,
      out: S`Not enough money!
Lee has 75.00`,
      quiz: { q: "What does { get; private set; } mean on a property?", o: ["Any code can read it, but only code inside the class can change it", "Nobody outside the class can read it", "It's a constant that never changes", "Only child classes can change it"], a: 0, w: "The getter is public, so anyone can read Balance. The setter is private, so only the class's own methods (Deposit, Withdraw) can change it." },
      task: { p: "Create a Pet class with a Name and a Hunger level from 0 to 10. Feed() lowers hunger by 3 (not below 0), Play() raises it by 2 (not above 10), and Status() prints the name and hunger.", h: "Math.Max(0, Hunger - 3) and Math.Min(10, Hunger + 2) keep the value in range.", s: S`var pet = new Pet("Biscuit");
pet.Play();
pet.Play();
pet.Feed();
pet.Status();

class Pet
{
    public string Name { get; }
    public int Hunger { get; private set; } = 5;

    public Pet(string name) => Name = name;

    public void Feed() => Hunger = Math.Max(0, Hunger - 3);
    public void Play() => Hunger = Math.Min(10, Hunger + 2);
    public void Status() => Console.WriteLine($"{Name}'s hunger: {Hunger}/10");
}` }
    },
    {
      t: "Exceptions", m: 20,
      b: S`<p>An <strong>exception</strong> is C#'s way of reporting an error while the program runs. If nothing catches it, the program crashes.</p>
<ul><li>Put risky code in <code>try { }</code>, and handle problems in one or more <code>catch</code> blocks.</li>
<li>Catch <em>specific</em> exceptions (<code>FormatException</code>, <code>DivideByZeroException</code>, <code>FileNotFoundException</code>) so you know what went wrong.</li>
<li><code>finally</code> always runs, error or not. It's good for tidying up.</li>
<li>You can raise your own with <code>throw new ArgumentException("message")</code>.</li></ul>
<p>Don't use empty <code>catch { }</code> blocks: hiding errors makes bugs much harder to find.</p>`,
      code: S`try
{
    Console.Write("Enter a number to divide 100 by: ");
    int n = int.Parse(Console.ReadLine() ?? "");
    Console.WriteLine(100 / n);
}
catch (FormatException)
{
    Console.WriteLine("That wasn't a number.");
}
catch (DivideByZeroException)
{
    Console.WriteLine("You can't divide by zero!");
}
finally
{
    Console.WriteLine("Done.");
}`,
      out: S`Enter a number to divide 100 by: 0
You can't divide by zero!
Done.`,
      quiz: { q: "When does a finally block run?", o: ["Always, whether or not an exception happened", "Only when an exception was caught", "Only when no exception happened", "Only if there is no catch block"], a: 0, w: "finally runs after the try (and any catch) every time, which makes it the right place for clean-up such as closing files." },
      task: { p: "Write a method SetAge(int age) that throws an ArgumentOutOfRangeException if age is below 0 or above 130. Call it with a bad value inside try/catch and print the exception's message.", h: "throw new ArgumentOutOfRangeException(nameof(age), \"Age must be 0-130\"); then catch (ArgumentOutOfRangeException ex) and print ex.Message.", s: S`try
{
    SetAge(25);
    SetAge(200);
}
catch (ArgumentOutOfRangeException ex)
{
    Console.WriteLine($"Problem: {ex.Message}");
}

static void SetAge(int age)
{
    if (age < 0 || age > 130)
        throw new ArgumentOutOfRangeException(nameof(age), "Age must be between 0 and 130");
    Console.WriteLine($"Age set to {age}");
}` }
    },
    {
      t: "Inheritance and interfaces", m: 30,
      b: S`<p><strong>Inheritance</strong> lets a class build on another: <code>class Dragon : Enemy</code> means a Dragon <em>is an</em> Enemy and gets everything Enemy has.</p>
<ul><li>Mark a base method <code>virtual</code> so child classes can <code>override</code> it. <code>base.Method()</code> calls the parent's version.</li>
<li>An <code>abstract</code> class can't be created directly; it exists to be inherited from, and its abstract members must be filled in.</li>
<li>An <strong>interface</strong> (<code>interface IShape { double Area(); }</code>) is a contract: any class that implements it promises to have those members.</li></ul>
<p>This gives you <strong>polymorphism</strong>: a <code>List&lt;Enemy&gt;</code> can hold slimes and dragons, and each one attacks in its own way.</p>`,
      code: S`List<Enemy> enemies = new() { new Slime(), new Dragon() };
foreach (Enemy e in enemies)
{
    Console.WriteLine($"{e.Name}: {e.Attack()} damage");
}

abstract class Enemy
{
    public abstract string Name { get; }
    public virtual int Attack() => 5;
}

class Slime : Enemy
{
    public override string Name => "Slime";
}

class Dragon : Enemy
{
    public override string Name => "Dragon";
    public override int Attack() => base.Attack() * 6;
}`,
      out: S`Slime: 5 damage
Dragon: 30 damage`,
      quiz: { q: "Which keyword lets a child class replace a virtual method from its parent?", o: ["override", "virtual", "new", "base"], a: 0, w: "The parent marks the method virtual; the child marks its replacement override. base is used to call the parent's version." },
      task: { p: "Create an interface IShape with a double Area() method. Implement it in Circle and Rectangle classes, put one of each in a List<IShape> and print each area to 2 decimal places.", h: "class Circle : IShape { ... public double Area() => Math.PI * Radius * Radius; }", s: S`var shapes = new List<IShape> { new Circle(2), new Rectangle(3, 4) };
foreach (IShape s in shapes)
{
    Console.WriteLine($"{s.GetType().Name}: {s.Area():F2}");
}

interface IShape
{
    double Area();
}

class Circle : IShape
{
    public double Radius { get; }
    public Circle(double radius) => Radius = radius;
    public double Area() => Math.PI * Radius * Radius;
}

class Rectangle : IShape
{
    public double Width { get; }
    public double Height { get; }
    public Rectangle(double w, double h) { Width = w; Height = h; }
    public double Area() => Width * Height;
}` }
    }
  ],
  cans: [
    "Create, build and run a .NET console project",
    "Pick suitable types and use string interpolation and formats",
    "Read input safely with TryParse",
    "Use if, switch expressions and the ternary operator",
    "Use for, foreach, while and do-while loops",
    "Write methods with parameters, defaults and return values",
    "Store data in arrays, List<T> and Dictionary<TKey, TValue>",
    "Design classes with properties, constructors and encapsulation",
    "Handle errors with try / catch / finally",
    "Use inheritance, override and interfaces"
  ],
  projects: [
    { lv: "Starter", n: "Console to-do list", d: "Add, complete, delete and list tasks from a simple text menu.", sk: "List<T>, loops, switch, methods", ms: ["Show a menu and read a choice in a loop", "Add tasks to a List<string>", "List tasks with numbers", "Mark tasks done or delete them by number", "Validate the number with TryParse", "Save tasks to a text file with File.WriteAllLines"] },
    { lv: "Intermediate", n: "Shop stock manager", d: "Track products, prices and quantities, warn about low stock and save data as JSON.", sk: "classes, lists, exceptions, files", ms: ["Design a Product class (name, price, quantity)", "Add, edit and remove products from a list", "Search products by name", "Show a low-stock report", "Save and load with System.Text.Json", "Catch and report bad input and missing files"] },
    { lv: "Stretch", n: "2D game in Unity", d: "A small platformer or top-down game with a player, enemies, collectables and a score.", sk: "classes, inheritance, events (plus the Unity editor)", ms: ["Install Unity Hub and complete the Roll-a-Ball style starter tutorial", "Make a player move with a C# script", "Add collectables and a score shown on screen", "Create an Enemy base class with two enemy types", "Add a game-over and restart screen", "Build the game so others can play it"] }
  ]
};
})();
