(function () {
const S = String.raw;
window.COURSES = window.COURSES || {};
window.COURSES.python = {
  name: "Python",
  badge: "Py",
  color: "#3572a5",
  prism: "python",
  runnable: true,
  tryName: "Programiz online Python",
  tryUrl: "https://www.programiz.com/python-programming/online-compiler/",
  starter: "# Write your code here\n",
  intro: S`Python reads almost like English, which makes it the gentlest first language. It is used for automation scripts, websites, data analysis, AI and small games. <strong>Python examples and challenges run right here in the page</strong>, so you can practise without installing anything. To work offline, install Python from <a href="https://www.python.org/downloads/">python.org</a> and write code in IDLE (comes with Python) or VS Code with the Python extension.`,
  lessons: [
    {
      t: "Your first program", m: 10,
      b: S`<p>A Python program is a list of instructions that run from top to bottom. The most basic instruction is <code>print()</code>, which shows something on the screen.</p>
<ul><li>Text (a <em>string</em>) goes inside quotes: <code>"Hello"</code> or <code>'Hello'</code>.</li>
<li>Numbers don't need quotes, and Python will work out sums for you.</li>
<li>Anything after a <code>#</code> is a <em>comment</em>: a note for humans that Python ignores.</li></ul>
<p>On your own computer you save code in a file ending in <code>.py</code> (for example <code>hello.py</code>) and run it with <code>python hello.py</code>, or press F5 in IDLE.</p>`,
      code: S`# My first Python program
print("Hello, world!")
print("I am learning Python.")
print(3 + 4)`,
      out: S`Hello, world!
I am learning Python.
7`,
      quiz: { q: "What does this line show?", code: S`print(2 * 3)`, o: ["2 * 3", "6", "23", "An error"], a: 1, w: "There are no quotes, so Python treats 2 * 3 as a sum and prints the answer, 6. With quotes, print(\"2 * 3\") would show the text exactly." },
      task: { p: "Write a program that prints your name on one line and your favourite hobby on the next line.", h: "You need two print() calls, each with text inside quotes.", s: S`print("My name is Sam")
print("My favourite hobby is drawing")` }
    },
    {
      t: "Variables and data types", m: 15,
      b: S`<p>A <strong>variable</strong> is a labelled box that stores a value so you can use it later. You create one with <code>=</code>: <code>score = 10</code>.</p>
<ul><li><code>int</code>: whole numbers like <code>17</code></li>
<li><code>float</code>: decimals like <code>1.75</code></li>
<li><code>str</code>: text like <code>"Alex"</code></li>
<li><code>bool</code>: <code>True</code> or <code>False</code></li></ul>
<p>Use <code>type()</code> to check a value's type. Variable names use lowercase_with_underscores and can't start with a number. An <strong>f-string</strong> (a string with <code>f</code> before the quotes) lets you drop variables straight into text with <code>{curly brackets}</code>.</p>`,
      code: S`name = "Alex"
age = 17
height = 1.75
is_student = True

print(f"{name} is {age} years old")
print(type(height))

age = age + 1
print("Next year:", age)`,
      out: S`Alex is 17 years old
<class 'float'>
Next year: 18`,
      quiz: { q: "What is printed?", code: S`x = "5"
y = 2
print(x * y)`, o: ["10", "55", "7", "An error"], a: 1, w: "x is the string \"5\", not the number 5. Multiplying a string by 2 repeats it, giving \"55\"." },
      task: { p: "Store a product name, its price and a quantity in variables. Print the total cost using an f-string, with the price shown to 2 decimal places.", h: "Multiply price by quantity. In an f-string, {total:.2f} rounds to 2 decimal places.", s: S`product = "Headphones"
price = 24.99
quantity = 2
total = price * quantity
print(f"{quantity} x {product} costs £{total:.2f}")` }
    },
    {
      t: "Input and type conversion", m: 15,
      b: S`<p><code>input()</code> pauses the program, shows a question and waits for the user to type something. Whatever they type comes back as a <strong>string</strong>, even if it looks like a number.</p>
<p>To do maths with it, convert it first:</p>
<ul><li><code>int("16")</code> gives the whole number <code>16</code></li>
<li><code>float("2.5")</code> gives the decimal <code>2.5</code></li>
<li><code>str(16)</code> turns a number back into text</li></ul>
<p>If the user types something that isn't a number, <code>int()</code> raises a <code>ValueError</code>. You'll learn to handle that safely in the Files and errors lesson.</p>
<p><strong>Running here:</strong> type your answers in the <em>Program input</em> box, one per line, before pressing Run.</p>`,
      code: S`name = input("What is your name? ")
age = int(input("How old are you? "))
print(f"Hi {name}! In 5 years you'll be {age + 5}.")`,
      out: S`What is your name? Sam
How old are you? 16
Hi Sam! In 5 years you'll be 21.`,
      input: "Sam\n16",
      quiz: { q: "The user types 16. What happens?", code: S`age = input("Age? ")
print(age + 1)`, o: ["It prints 17", "It prints 161", "TypeError: can only concatenate str to str", "It prints 16"], a: 2, w: "input() returns the string \"16\". Python won't add a string and a number together, so you get a TypeError. Fix it with int(input(...))." },
      task: { p: "Ask the user for two numbers. Print their sum and their average.", h: "Wrap each input() in float() so decimals work. The average is (a + b) / 2.", s: S`a = float(input("First number: "))
b = float(input("Second number: "))
print("Sum:", a + b)
print("Average:", (a + b) / 2)`, input: "4\n7" }
    },
    {
      t: "Making decisions", m: 20,
      b: S`<p><code>if</code> statements let your program choose what to do. Python checks each condition in order and runs the first block that is <code>True</code>.</p>
<ul><li>Comparisons: <code>==</code> equal, <code>!=</code> not equal, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code></li>
<li>Combine conditions with <code>and</code>, <code>or</code>, <code>not</code></li>
<li><code>elif</code> means "else if"; <code>else</code> catches everything left over</li></ul>
<p><strong>Indentation matters.</strong> The 4 spaces after the colon show which lines belong to each branch. Mixing up indentation is the most common beginner error in Python.</p>`,
      code: S`score = 72

if score >= 70:
    print("Distinction")
elif score >= 50:
    print("Merit")
elif score >= 40:
    print("Pass")
else:
    print("Not yet - keep going!")`,
      out: S`Distinction`,
      quiz: { q: "What is printed?", code: S`temp = 15
if temp > 20:
    print("Hot")
elif temp > 10:
    print("Mild")
else:
    print("Cold")`, o: ["Hot", "Mild", "Cold", "Mild and Cold"], a: 1, w: "15 is not above 20, so the first branch is skipped. 15 is above 10, so \"Mild\" prints and the rest of the chain is skipped." },
      task: { p: "Ask for a password. If it is shorter than 8 characters print \"Too short\". Otherwise, if it is exactly \"password\" print \"Too obvious\". Otherwise print \"Strong enough\".", h: "len(text) gives the number of characters. Use if / elif / else.", s: S`password = input("Choose a password: ")

if len(password) < 8:
    print("Too short")
elif password == "password":
    print("Too obvious")
else:
    print("Strong enough")`, input: "sunflower42" }
    },
    {
      t: "Loops", m: 20,
      b: S`<p>Loops repeat code so you don't have to copy and paste it.</p>
<ul><li>A <strong><code>for</code> loop</strong> runs once for each item in a sequence. <code>range(1, 6)</code> gives 1, 2, 3, 4, 5. The stop number is <em>not</em> included.</li>
<li><code>range(start, stop, step)</code> lets you count in jumps, e.g. <code>range(0, 20, 5)</code>.</li>
<li>A <strong><code>while</code> loop</strong> keeps going as long as its condition is <code>True</code>. Make sure something inside it changes, or it will loop forever.</li>
<li><code>break</code> leaves a loop early; <code>continue</code> skips to the next round.</li></ul>`,
      code: S`for i in range(1, 6):
    print(i, "squared is", i * i)

count = 3
while count > 0:
    print("Countdown:", count)
    count -= 1
print("Lift off!")`,
      out: S`1 squared is 1
2 squared is 4
3 squared is 9
4 squared is 16
5 squared is 25
Countdown: 3
Countdown: 2
Countdown: 1
Lift off!`,
      quiz: { q: "What is printed?", code: S`for i in range(2, 10, 3):
    print(i, end=" ")`, o: ["2 5 8", "2 5 8 11", "3 6 9", "2 3 4 5 6 7 8 9"], a: 0, w: "Start at 2 and add 3 each time: 2, 5, 8. The next value, 11, is past the stop value of 10, so the loop ends." },
      task: { p: "Ask the user for a number and print its times table from 1 to 12, in the form \"7 x 3 = 21\".", h: "Convert the input with int(), then use for i in range(1, 13).", s: S`n = int(input("Which times table? "))
for i in range(1, 13):
    print(f"{n} x {i} = {n * i}")`, input: "7" }
    },
    {
      t: "Functions", m: 20,
      b: S`<p>A <strong>function</strong> is a named block of code you can run whenever you need it. Functions stop you repeating yourself and make big programs easier to read and test.</p>
<ul><li>Create one with <code>def name(parameters):</code></li>
<li><code>return</code> sends a value back to whoever called the function. Without it, the function gives back <code>None</code>.</li>
<li>Parameters can have <strong>default values</strong>, used when the caller leaves them out.</li>
<li>Variables made inside a function only exist inside it (this is called <em>scope</em>).</li></ul>
<p>A good habit: each function does one clear job and has a name that says what that job is.</p>`,
      code: S`def area_of_rectangle(width, height):
    return width * height

def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

print(area_of_rectangle(4, 5))
greet("Sam")
greet("Priya", "Welcome")`,
      out: S`20
Hello, Sam!
Welcome, Priya!`,
      quiz: { q: "What is printed?", code: S`def double(n):
    n * 2

print(double(4))`, o: ["8", "None", "4", "An error"], a: 1, w: "The function works out n * 2 but never returns it. A function with no return statement gives back None." },
      task: { p: "Write a function is_even(n) that returns True if n is even and False otherwise. Use it to print every even number from 1 to 20.", h: "A number is even when n % 2 == 0 (% gives the remainder after dividing).", s: S`def is_even(n):
    return n % 2 == 0

for number in range(1, 21):
    if is_even(number):
        print(number)` }
    },
    {
      t: "Lists", m: 20,
      b: S`<p>A <strong>list</strong> stores many values in order, inside square brackets: <code>[56, 78, 91]</code>.</p>
<ul><li>Positions (<em>indexes</em>) start at <strong>0</strong>. <code>scores[0]</code> is the first item; <code>scores[-1]</code> is the last.</li>
<li><code>append()</code> adds to the end, <code>remove()</code> deletes a value, <code>pop()</code> removes by position.</li>
<li><code>len()</code>, <code>max()</code>, <code>min()</code>, <code>sum()</code> and <code>sorted()</code> all work on lists.</li>
<li><strong>Slicing</strong> takes part of a list: <code>scores[1:3]</code> gives items 1 and 2 (the end is not included).</li>
<li><code>if "x" in my_list:</code> checks whether something is in the list.</li></ul>`,
      code: S`scores = [56, 78, 91, 45]
scores.append(88)

print(scores[0])      # first item
print(scores[-1])     # last item
print(len(scores))
print(max(scores), min(scores))
print(sorted(scores))
print(scores[1:3])`,
      out: S`56
88
5
91 45
[45, 56, 78, 88, 91]
[78, 91]`,
      quiz: { q: "What is printed?", code: S`nums = [10, 20, 30, 40]
print(nums[1:3])`, o: ["[20, 30]", "[10, 20, 30]", "[20, 30, 40]", "[10, 20]"], a: 0, w: "The slice starts at index 1 (the value 20) and stops before index 3, so you get [20, 30]." },
      task: { p: "Build a shopping list program. Keep asking the user for items until they type \"done\", then print the list with numbers, like \"1. milk\".", h: "Start with an empty list, use while True with break, then enumerate(items, start=1) to number them.", s: S`items = []
while True:
    item = input("Add an item (or 'done'): ")
    if item.lower() == "done":
        break
    items.append(item)

for number, item in enumerate(items, start=1):
    print(f"{number}. {item}")`, input: "milk\nbread\napples\ndone" }
    },
    {
      t: "Dictionaries", m: 20,
      b: S`<p>A <strong>dictionary</strong> stores <em>key: value</em> pairs, like a real dictionary stores words and meanings. Use one when you want to look things up by name instead of by position.</p>
<ul><li>Read a value with <code>d["key"]</code>. This crashes if the key is missing, so <code>d.get("key", default)</code> is safer.</li>
<li>Add or change a value with <code>d["key"] = value</code>.</li>
<li>Loop over pairs with <code>for key, value in d.items():</code></li>
<li><code>"key" in d</code> checks whether a key exists.</li></ul>
<p>Dictionaries are perfect for records (a student, a product) and for counting things.</p>`,
      code: S`student = {"name": "Jordan", "course": "IT", "grade": "Merit"}
print(student["name"])

student["grade"] = "Distinction"
student["year"] = 2
for key, value in student.items():
    print(key, "->", value)

word_counts = {}
for word in "the cat and the hat".split():
    word_counts[word] = word_counts.get(word, 0) + 1
print(word_counts)`,
      out: S`Jordan
name -> Jordan
course -> IT
grade -> Distinction
year -> 2
{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}`,
      quiz: { q: "What is printed?", code: S`stock = {"apples": 5, "pears": 0}
print(stock.get("plums", -1))`, o: ["-1", "0", "None", "KeyError"], a: 0, w: "\"plums\" isn't a key, so get() returns the default you gave it: -1. Using stock[\"plums\"] would have raised a KeyError." },
      task: { p: "Make a dictionary of three countries and their capital cities. Ask the user for a country and print its capital, or \"I don't know that one\" if it isn't in the dictionary.", h: "Use .get() with a default message, or check with if country in capitals.", s: S`capitals = {"France": "Paris", "Japan": "Tokyo", "Kenya": "Nairobi"}
country = input("Which country? ").strip().title()
print(capitals.get(country, "I don't know that one"))`, input: "japan" }
    },
    {
      t: "Files and errors", m: 25,
      b: S`<p>Real programs need to <strong>save data</strong> and <strong>cope with mistakes</strong>.</p>
<ul><li><code>with open("file.txt", "w") as f:</code> opens a file for writing. <code>"r"</code> reads, <code>"a"</code> adds to the end. The file closes itself when the block ends.</li>
<li>Loop over a file to read it line by line. <code>.strip()</code> removes the newline; <code>.split(",")</code> breaks a line into parts.</li>
<li><code>try</code> / <code>except</code> catches errors so your program doesn't crash. Catch specific errors such as <code>ValueError</code> or <code>FileNotFoundError</code>.</li></ul>
<p>Here in the browser, files are saved in temporary memory. On your computer they appear next to your <code>.py</code> file.</p>`,
      code: S`# Save some scores to a file
with open("scores.txt", "w") as f:
    f.write("Alex,72\n")
    f.write("Sam,85\n")

# Read them back
with open("scores.txt") as f:
    for line in f:
        name, score = line.strip().split(",")
        print(name, "scored", score)

try:
    number = int("twelve")
except ValueError:
    print("That wasn't a whole number!")`,
      out: S`Alex scored 72
Sam scored 85
That wasn't a whole number!`,
      quiz: { q: "What is printed?", code: S`try:
    x = int("7")
    print(x + 1)
except ValueError:
    print("Bad")`, o: ["8", "Bad", "71", "8 and then Bad"], a: 0, w: "\"7\" converts to a number without any problem, so no error happens, 8 is printed, and the except block is skipped." },
      task: { p: "Keep asking the user for their age until they enter a valid whole number, then thank them and show it.", h: "Put the int(input(...)) inside try, break out of a while True loop when it works, and print a friendly message in except ValueError.", s: S`while True:
    try:
        age = int(input("Enter your age: "))
        break
    except ValueError:
        print("Please type a whole number, e.g. 17")

print("Thanks! You are", age)`, input: "seventeen\n17" }
    },
    {
      t: "Classes and objects", m: 25,
      b: S`<p>A <strong>class</strong> is a blueprint that bundles data (<em>attributes</em>) with the actions that use it (<em>methods</em>). An <strong>object</strong> is one thing built from that blueprint. This style is called object-oriented programming (OOP), and games use it everywhere: a <code>Player</code>, an <code>Enemy</code>, an <code>Item</code>.</p>
<ul><li><code>__init__</code> runs when you create an object and sets up its attributes.</li>
<li><code>self</code> means "this particular object", so <code>self.health</code> is this player's health.</li>
<li>Every method's first parameter is <code>self</code>.</li></ul>`,
      code: S`class Player:
    def __init__(self, name, health=100):
        self.name = name
        self.health = health

    def take_damage(self, amount):
        self.health = max(0, self.health - amount)
        print(f"{self.name} has {self.health} HP left")

    def is_alive(self):
        return self.health > 0

hero = Player("Rin")
hero.take_damage(30)
hero.take_damage(80)
print("Alive?", hero.is_alive())`,
      out: S`Rin has 70 HP left
Rin has 0 HP left
Alive? False`,
      quiz: { q: "Inside a method, what does self refer to?", o: ["The object the method was called on", "A reserved name for the class itself", "The parent class", "A global variable shared by all objects"], a: 0, w: "When you call hero.take_damage(30), Python passes hero in as self, so the method changes that object's own data." },
      task: { p: "Create a BankAccount class with an owner and a balance. Add deposit(amount) and withdraw(amount) methods. withdraw should refuse (and print a message) if there isn't enough money.", h: "Set self.owner and self.balance in __init__. In withdraw, check if amount > self.balance before subtracting.", s: S`class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough money!")
            return False
        self.balance -= amount
        return True

account = BankAccount("Lee", 50)
account.deposit(25)
account.withdraw(100)
print(account.owner, "has", account.balance)` }
    }
  ],
  cans: [
    "Write and run a Python program that prints output",
    "Store data in variables and explain int, float, str and bool",
    "Read user input and convert it to a number safely",
    "Use if / elif / else with and, or and not",
    "Use for and while loops, including break",
    "Write functions with parameters and return values",
    "Use lists and dictionaries to store and look up data",
    "Read and write files and handle errors with try / except",
    "Design a simple class with attributes and methods",
    "Read an error message and find the line that caused it"
  ],
  projects: [
    { lv: "Starter", n: "Quiz game", d: "A multiple-choice quiz on a topic you know well, with a score at the end.", sk: "input, if, loops, lists, dictionaries", ms: ["Ask one question and check the answer", "Store 5+ questions in a list of dictionaries", "Loop through the questions and keep score", "Show a final score and a rating message", "Shuffle the questions with random.shuffle", "Save the high score to a file"] },
    { lv: "Intermediate", n: "Money tracker", d: "Record spending by category, show totals and save everything to a CSV file between runs.", sk: "functions, dictionaries, files, try/except", ms: ["Write a menu loop: add, view, totals, quit", "Add an expense with amount, category and date", "Show a total per category using a dictionary", "Save expenses to a CSV file and load them at start", "Reject bad input (letters as amounts) with try/except", "Add a monthly budget warning"] },
    { lv: "Stretch", n: "Text adventure", d: "Explore rooms, pick up items and solve a puzzle, with the ability to save and load your game.", sk: "classes, dictionaries, files, functions", ms: ["Map out 5 rooms and how they connect on paper", "Store rooms in a dictionary and move with commands", "Create a Player class with an inventory list", "Add a locked door that needs an item", "Save and load the game state to a file", "Add a win condition and an ending"] }
  ]
};
})();
