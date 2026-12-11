(function () {
const S = String.raw;
window.COURSES = window.COURSES || {};
window.COURSES.r = {
  name: "R",
  badge: "R",
  color: "#2468c0",
  prism: "r",
  runnable: false,
  tryName: "webR (R in your browser)",
  tryUrl: "https://webr.r-wasm.org/latest/",
  starter: "# Write your code here\n",
  intro: S`R is the language of statistics and data analysis. Scientists, analysts and journalists use it to clean data, run statistics and draw charts. It works differently from the other languages here: almost everything is a <em>vector</em>, and you often get answers with one line instead of a loop. Try code in your browser with <a href="https://webr.r-wasm.org/latest/">webR</a>, or install <strong>R</strong> from <a href="https://cran.r-project.org/">CRAN</a> and then <strong>RStudio Desktop</strong> from Posit. In RStudio, write code in a script and press <strong>Ctrl+Enter</strong> to run the current line.`,
  lessons: [
    {
      t: "The R console", m: 10,
      b: S`<p>R can be used like a powerful calculator. Type an expression and R prints the answer. The <code>[1]</code> in front of results means "this line starts with item 1", because R treats every answer as a list of values (a <em>vector</em>).</p>
<ul><li><code>^</code> means "to the power of": <code>2^5</code> is 32</li>
<li><code>print()</code> shows a value; <code>cat()</code> prints plain text without the <code>[1]</code> or quotes</li>
<li><code>#</code> starts a comment</li>
<li>Type <code>?mean</code> to open the help page for any function</li></ul>`,
      code: S`# R can be used like a calculator
5 + 3
10 / 4
2^5

print("Hello, world!")
cat("I am learning R\n")
sqrt(144)`,
      out: S`[1] 8
[1] 2.5
[1] 32
[1] "Hello, world!"
I am learning R
[1] 12`,
      quiz: { q: "What does the [1] at the start of R's output mean?", o: ["The line starts with element number 1 of the result", "The code ran without errors", "It's the line number of your script", "There is exactly one answer"], a: 0, w: "R shows results as vectors. For long results that wrap onto several lines, each line starts with the position of its first value, like [1] and [13]." },
      task: { p: "Work out how many hours there are in a year, store it, and print a sentence about it with cat().", h: "hours <- 365 * 24, then cat(\"There are\", hours, \"hours in a year\\n\").", s: S`hours <- 365 * 24
cat("There are", hours, "hours in a year\n")` }
    },
    {
      t: "Variables and types", m: 15,
      b: S`<p>R uses an arrow to store values: <code>age &lt;- 17</code>. (<code>=</code> also works, but <code>&lt;-</code> is the R tradition.)</p>
<ul><li><strong>numeric</strong>: <code>17</code>, <code>3.5</code></li>
<li><strong>character</strong>: <code>"text"</code></li>
<li><strong>logical</strong>: <code>TRUE</code> or <code>FALSE</code></li>
<li><strong>NA</strong>: a missing value, very common in real data</li></ul>
<p><code>class()</code> tells you the type. <code>paste()</code> joins text with spaces, and <code>paste0()</code> joins it with no space. Names can contain dots and underscores, and R is case-sensitive.</p>`,
      code: S`name <- "Riley"
age <- 17
likes_r <- TRUE

class(name)
class(age)

greeting <- paste("Hi", name, "- you are", age)
print(greeting)
paste0("file", 1, ".csv")`,
      out: S`[1] "character"
[1] "numeric"
[1] "Hi Riley - you are 17"
[1] "file1.csv"`,
      quiz: { q: "What does this return?", code: S`paste("a", "b", sep = "-")`, o: ["\"a-b\"", "\"a b\"", "\"ab\"", "\"a - b\""], a: 0, w: "sep sets what goes between the pieces. The default is a space; here it's a hyphen." },
      task: { p: "Store a price of 2.5 and a quantity of 5. Work out the total and print \"Total: 12.50\" with 2 decimal places.", h: "format(total, nsmall = 2) keeps two decimal places. Join it to the label with paste().", s: S`price <- 2.5
quantity <- 5
total <- price * quantity
print(paste("Total:", format(total, nsmall = 2)))` }
    },
    {
      t: "Vectors", m: 20,
      b: S`<p>A <strong>vector</strong> is a list of values of the same type, made with <code>c()</code> (for "combine"). Vectors are the heart of R.</p>
<ul><li>R counts from <strong>1</strong>, not 0: <code>scores[1]</code> is the first item</li>
<li><code>1:10</code> makes the numbers 1 to 10; <code>seq(0, 100, by = 10)</code> counts in steps</li>
<li><strong>Vectorised maths</strong>: <code>scores * 1.1</code> multiplies every value at once, with no loop needed</li>
<li>A negative index removes items: <code>x[-1]</code> is everything except the first</li>
<li>Filter with a condition: <code>scores[scores &gt; 70]</code></li>
<li><code>sum</code>, <code>mean</code>, <code>max</code>, <code>min</code>, <code>length</code> and <code>sort</code> all take a vector</li></ul>`,
      code: S`scores <- c(72, 58, 91, 66, 80)
scores[1]            # R counts from 1
scores[2:3]
scores * 1.1         # applies to every element
mean(scores)
scores[scores > 70]  # filter
length(scores)

names(scores) <- c("Ava", "Ben", "Cal", "Dee", "Eli")
scores["Cal"]`,
      out: S`[1] 72
[1] 58 91
[1]  79.2  63.8 100.1  72.6  88.0
[1] 73.4
[1] 72 91 80
[1] 5
Cal
 91 `,
      quiz: { q: "What does this return?", code: S`x <- c(4, 8, 15)
x[-1]`, o: ["8 15", "15", "4 8", "An error"], a: 0, w: "In R a negative index means \"leave this one out\", so x[-1] drops the first element and keeps 8 and 15." },
      task: { p: "Store a week of daily temperatures in a vector. Print the average, how many days were above 15, and which days (by position) those were.", h: "mean(temps), sum(temps > 15) counts TRUE values, and which(temps > 15) gives their positions.", s: S`temps <- c(12, 16, 18, 14, 21, 15, 17)
mean(temps)
sum(temps > 15)
which(temps > 15)` }
    },
    {
      t: "Decisions and loops", m: 20,
      b: S`<p><code>if</code> / <code>else</code> works as in other languages, with the condition in round brackets and code in curly brackets. Put <code>else</code> on the same line as the closing <code>}</code>.</p>
<ul><li><code>ifelse(test, yes, no)</code> is the <strong>vectorised</strong> version: it checks every element of a vector at once</li>
<li><code>for (i in 1:3)</code> loops over a vector</li>
<li><code>while (condition)</code> repeats while something is true</li></ul>
<p>R programmers use fewer loops than other languages, because vectorised functions like <code>ifelse</code>, <code>sum</code> and <code>mean</code> are shorter and much faster.</p>`,
      code: S`score <- 64
if (score >= 70) {
  print("Distinction")
} else if (score >= 50) {
  print("Merit")
} else {
  print("Pass or below")
}

marks <- c(45, 72, 58)
ifelse(marks >= 50, "pass", "fail")

for (i in 1:3) {
  cat("Round", i, "\n")
}`,
      out: S`[1] "Merit"
[1] "fail" "pass" "pass"
Round 1
Round 2
Round 3 `,
      quiz: { q: "What does this return?", code: S`ifelse(c(1, 6, 3) > 2, "yes", "no")`, o: ["\"no\" \"yes\" \"yes\"", "\"yes\"", "\"no\" \"yes\" \"no\"", "An error: if needs one value"], a: 0, w: "ifelse checks each element: 1 > 2 is FALSE, 6 > 2 is TRUE, 3 > 2 is TRUE." },
      task: { p: "FizzBuzz in R: for the numbers 1 to 20, print \"Fizz\" for multiples of 3, \"Buzz\" for multiples of 5, \"FizzBuzz\" for both, and otherwise the number.", h: "%% is R's remainder operator. Check i %% 15 == 0 first.", s: S`for (i in 1:20) {
  if (i %% 15 == 0) {
    print("FizzBuzz")
  } else if (i %% 3 == 0) {
    print("Fizz")
  } else if (i %% 5 == 0) {
    print("Buzz")
  } else {
    print(i)
  }
}` }
    },
    {
      t: "Functions", m: 20,
      b: S`<p>Make a function with <code>function()</code> and store it in a name like any other value.</p>
<ul><li>The <strong>last expression</strong> in the function is returned automatically. You can also use <code>return()</code> to leave early.</li>
<li>Arguments can have defaults: <code>to = "F"</code></li>
<li>Call with named arguments to make code clearer: <code>convert_temp(20, to = "K")</code></li>
<li>If your function uses vectorised maths, it automatically works on whole vectors too.</li></ul>`,
      code: S`convert_temp <- function(celsius, to = "F") {
  if (to == "F") {
    celsius * 9 / 5 + 32
  } else {
    celsius + 273.15
  }
}

convert_temp(20)
convert_temp(20, to = "K")
convert_temp(c(0, 37, 100))   # works on whole vectors`,
      out: S`[1] 68
[1] 293.15
[1]  32.0  98.6 212.0`,
      quiz: { q: "What does f(3) return?", code: S`f <- function(x, y = 2) x^y`, o: ["9", "6", "8", "An error: y is missing"], a: 0, w: "y wasn't given, so it uses its default of 2. 3^2 = 9." },
      task: { p: "Write a function pct(part, total, digits = 1) that returns part as a percentage of total, rounded. Test it on 17 out of 40.", h: "round(part / total * 100, digits)", s: S`pct <- function(part, total, digits = 1) {
  round(part / total * 100, digits)
}

pct(17, 40)            # 42.5
pct(1, 3, digits = 2)  # 33.33` }
    },
    {
      t: "Lists and factors", m: 20,
      b: S`<p>A vector holds one type. A <strong>list</strong> can hold anything, even other lists, so it's good for records with mixed data.</p>
<ul><li>Name the parts: <code>list(name = "Juno", level = 7)</code></li>
<li>Get a part with <code>$</code> (<code>player$name</code>) or <code>[[ ]]</code> (<code>player[["name"]]</code>)</li>
<li><code>str()</code> shows the structure of any object, which is very useful when you're lost</li></ul>
<p>A <strong>factor</strong> stores categories (like colours, grades or regions). <code>levels()</code> lists the categories and <code>table()</code> counts how often each appears.</p>`,
      code: S`player <- list(name = "Juno", level = 7, items = c("sword", "map"))
player$name
player$items[2]
player$level <- player$level + 1
str(player)

colours <- factor(c("red", "blue", "red", "green", "red"))
levels(colours)
table(colours)`,
      out: S`[1] "Juno"
[1] "map"
List of 3
 $ name : chr "Juno"
 $ level: num 8
 $ items: chr [1:2] "sword" "map"
[1] "blue"  "green" "red"
colours
 blue green   red
    1     1     3 `,
      quiz: { q: "For a list l with an element called a, what's the difference between l[\"a\"] and l[[\"a\"]]?", o: ["[ ] gives back a smaller list; [[ ]] gives the element itself", "They are exactly the same", "[[ ]] gives back a list; [ ] gives the element", "[ ] only works with numbers"], a: 0, w: "Single brackets keep the container (a list with one item). Double brackets reach inside and return the value itself, same as l$a." },
      task: { p: "Create a list describing a book or film with a title, a year and a vector of genres. Print a sentence like \"Coraline (2009): fantasy, horror\".", h: "paste(film$genres, collapse = \", \") joins a vector into one string.", s: S`film <- list(title = "Coraline", year = 2009, genres = c("fantasy", "horror"))
cat(film$title, " (", film$year, "): ",
    paste(film$genres, collapse = ", "), "\n", sep = "")` }
    },
    {
      t: "Data frames", m: 25,
      b: S`<p>A <strong>data frame</strong> is a table: each column is a vector, and all columns have the same length. It's how R stores almost all real data.</p>
<ul><li><code>df$score</code> gets one column</li>
<li><code>df[row, column]</code> picks cells; leave a side blank to mean "all": <code>df[df$score &gt; 60, ]</code> keeps rows where the score is above 60</li>
<li>Add a column by assigning to it: <code>df$grade &lt;- ...</code></li>
<li><code>nrow</code>, <code>ncol</code>, <code>head</code>, <code>str</code> and <code>summary</code> help you explore</li>
<li><code>df[order(-df$score), ]</code> sorts from highest to lowest</li></ul>`,
      code: S`students <- data.frame(
  name  = c("Ava", "Ben", "Cal", "Dee"),
  unit  = c("Networks", "Networks", "Games", "Games"),
  score = c(72, 58, 91, 66)
)

str(students)
students[students$score > 60, ]

students$grade <- ifelse(students$score >= 70, "D", "M")
students[order(-students$score), ]
mean(students$score)`,
      out: S`'data.frame':	4 obs. of  3 variables:
 $ name : chr  "Ava" "Ben" "Cal" "Dee"
 $ unit : chr  "Networks" "Networks" "Games" "Games"
 $ score: num  72 58 91 66
  name     unit score
1  Ava Networks    72
3  Cal    Games    91
4  Dee    Games    66
  name     unit score grade
3  Cal    Games    91     D
1  Ava Networks    72     D
4  Dee    Games    66     M
2  Ben Networks    58     M
[1] 71.75`,
      quiz: { q: "What does df[2, \"y\"] return?", code: S`df <- data.frame(x = c(5, 9, 2), y = c("a", "b", "c"))
df[2, "y"]`, o: ["\"b\"", "9", "\"a\" \"b\" \"c\"", "The whole second row"], a: 0, w: "Row 2, column y: the value \"b\". df[2, ] (column left blank) would give the whole row." },
      task: { p: "Make a data frame of 5 products with a name, price and stock level. Show only the products with fewer than 10 in stock, sorted from cheapest to most expensive.", h: "low <- products[products$stock < 10, ] then low[order(low$price), ]", s: S`products <- data.frame(
  name  = c("Pen", "Pad", "Ruler", "Glue", "Tape"),
  price = c(1.20, 2.50, 0.99, 1.80, 1.10),
  stock = c(25, 4, 8, 12, 3)
)

low <- products[products$stock < 10, ]
low[order(low$price), ]` }
    },
    {
      t: "Importing and summarising data", m: 25,
      b: S`<p>Real analysis starts with a data file. <code>read.csv("file.csv")</code> loads a spreadsheet-style CSV into a data frame, and <code>write.csv()</code> saves one. RStudio's <em>Session → Set Working Directory</em> controls where R looks for files.</p>
<ul><li>R comes with practice datasets such as <code>mtcars</code> (cars) and <code>iris</code> (flowers), so you can practise without downloading anything</li>
<li><code>summary()</code> gives min, quartiles, median, mean and max in one go</li>
<li><code>aggregate(value ~ group, data, FUN = mean)</code> works out a statistic for each group</li>
<li>Missing values (<code>NA</code>) make <code>mean</code> return <code>NA</code>. Add <code>na.rm = TRUE</code> to ignore them.</li></ul>`,
      code: S`# Built-in dataset, no download needed
head(mtcars, 3)
summary(mtcars$mpg)

# Average miles-per-gallon for each number of cylinders
aggregate(mpg ~ cyl, data = mtcars, FUN = mean)

# Missing values
x <- c(4, NA, 10)
mean(x)
mean(x, na.rm = TRUE)

# Save part of the data, then load it back
write.csv(mtcars[1:5, 1:3], "cars.csv")
cars <- read.csv("cars.csv")
nrow(cars)`,
      out: S`              mpg cyl disp  hp drat    wt  qsec vs am gear carb
Mazda RX4     21.0   6  160 110 3.90 2.620 16.46  0  1    4    4
Mazda RX4 Wag 21.0   6  160 110 3.90 2.875 17.02  0  1    4    4
Datsun 710    22.8   4  108  93 3.85 2.320 18.61  1  1    4    1
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.
  10.40   15.43   19.20   20.09   22.80   33.90
  cyl      mpg
1   4 26.66364
2   6 19.74286
3   8 15.10000
[1] NA
[1] 7
[1] 5`,
      quiz: { q: "What does this return?", code: S`mean(c(2, NA, 4))`, o: ["NA", "3", "2", "An error"], a: 0, w: "If any value is missing, R can't know the true mean, so it returns NA. mean(c(2, NA, 4), na.rm = TRUE) gives 3." },
      task: { p: "Using the built-in iris dataset, find the average Petal.Length for each Species, and the largest Sepal.Width in the whole dataset.", h: "aggregate(Petal.Length ~ Species, data = iris, FUN = mean) and max(iris$Sepal.Width).", s: S`aggregate(Petal.Length ~ Species, data = iris, FUN = mean)
max(iris$Sepal.Width)` }
    },
    {
      t: "Charts", m: 25,
      b: S`<p>Charts are where R shines. <strong>Base R</strong> has quick functions built in:</p>
<ul><li><code>hist()</code> histogram, <code>barplot()</code> bar chart, <code>boxplot()</code> box plot, <code>plot(x, y)</code> scatter plot</li>
<li>Add <code>main</code> (title), <code>xlab</code>/<code>ylab</code> (axis labels) and <code>col</code> (colour)</li></ul>
<p><strong>ggplot2</strong> is the most popular charting package. You build a chart in layers: data, then <code>aes()</code> (which columns go on which axis or colour), then a <em>geom</em> such as <code>geom_point()</code> or <code>geom_col()</code>, then labels. Install it once with <code>install.packages("ggplot2")</code> and load it each session with <code>library(ggplot2)</code>.</p>`,
      code: S`# Base R charts
hist(mtcars$mpg, main = "Fuel economy",
     xlab = "Miles per gallon", col = "skyblue")

plot(mtcars$wt, mtcars$mpg,
     main = "Heavier cars use more fuel",
     xlab = "Weight (1000 lbs)", ylab = "MPG", pch = 19)

# ggplot2: install once, then load each session
# install.packages("ggplot2")
library(ggplot2)
ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  labs(title = "Weight vs MPG", x = "Weight", y = "MPG",
       colour = "Cylinders")`,
      quiz: { q: "In ggplot2, what does aes() describe?", o: ["Which data columns map to visual properties like x, y and colour", "The chart's colour theme", "The type of chart to draw", "Where to save the image"], a: 0, w: "aes stands for aesthetics: the link between your data and what you see. The geom (geom_point, geom_col...) decides the chart type." },
      task: { p: "Draw a bar chart showing how many cars in mtcars have 4, 6 and 8 cylinders, with a title and axis labels.", h: "table(mtcars$cyl) counts each value; pass the result to barplot().", s: S`counts <- table(mtcars$cyl)
barplot(counts,
        main = "Cars by number of cylinders",
        xlab = "Cylinders", ylab = "Number of cars",
        col = "steelblue")` }
    },
    {
      t: "Tidy data with dplyr", m: 30,
      b: S`<p><strong>dplyr</strong> (part of the tidyverse) gives you clear verbs for the jobs you do most with data:</p>
<ul><li><code>filter()</code> keeps rows that match a condition</li>
<li><code>select()</code> picks columns</li>
<li><code>mutate()</code> adds or changes columns</li>
<li><code>arrange()</code> sorts (<code>desc()</code> for high to low)</li>
<li><code>group_by()</code> + <code>summarise()</code> work out statistics per group; <code>n()</code> counts rows</li></ul>
<p>The <strong>pipe</strong> <code>|&gt;</code> (R 4.1 and later; older code uses <code>%&gt;%</code>) passes the result of one step into the next, so you can read the code top to bottom like a recipe.</p>`,
      code: S`# install.packages("dplyr")
library(dplyr)

mtcars |>
  filter(hp > 100) |>
  mutate(kpl = mpg * 0.425) |>
  group_by(cyl) |>
  summarise(cars = n(), avg_kpl = mean(kpl)) |>
  arrange(desc(avg_kpl))`,
      quiz: { q: "Which dplyr verb keeps only the rows that match a condition?", o: ["filter()", "select()", "mutate()", "arrange()"], a: 0, w: "filter works on rows; select works on columns; mutate adds columns; arrange sorts." },
      task: { p: "Using iris and dplyr, work out the mean Sepal.Length for each Species and sort the result from highest to lowest.", h: "iris |> group_by(Species) |> summarise(...) |> arrange(desc(...))", s: S`library(dplyr)

iris |>
  group_by(Species) |>
  summarise(mean_sepal = mean(Sepal.Length)) |>
  arrange(desc(mean_sepal))` }
    }
  ],
  cans: [
    "Run R code in RStudio and use the help pages",
    "Store values and tell numeric, character and logical apart",
    "Create, index and filter vectors (remembering R counts from 1)",
    "Use if / else, ifelse and for loops",
    "Write functions with default arguments",
    "Use lists and factors, and inspect objects with str()",
    "Create, filter and sort data frames",
    "Import a CSV and summarise it, handling NA values",
    "Draw and label charts in base R and ggplot2",
    "Transform data with dplyr verbs and the pipe"
  ],
  projects: [
    { lv: "Starter", n: "My own data survey", d: "Collect a small dataset you care about (screen time, sleep, game scores, spending) and analyse it.", sk: "vectors, data frames, summary, base charts", ms: ["Record at least 14 days of data in a spreadsheet and save as CSV", "Load it with read.csv and check it with str()", "Work out averages, highest and lowest values", "Draw a line or bar chart over time", "Compare weekdays with weekends", "Write 3 sentences on what you found"] },
    { lv: "Intermediate", n: "Public data report", d: "Answer three questions about a real dataset with dplyr and ggplot2, written up as an R Markdown report.", sk: "dplyr, ggplot2, R Markdown", ms: ["Pick a dataset (built-in, or a CSV from a site like Kaggle or data.gov.uk)", "Write 3 questions you want to answer", "Clean it: fix column names, handle NA values", "Answer each question with a table and a chart", "Knit everything into an R Markdown HTML report", "Add a conclusion and the limits of your data"] },
    { lv: "Stretch", n: "Interactive Shiny dashboard", d: "A web app where users pick filters and see charts and tables update live.", sk: "functions, dplyr, ggplot2, Shiny", ms: ["Install shiny and run the built-in example app", "Show your dataset in a table", "Add a dropdown to filter it", "Draw a ggplot chart that reacts to the filter", "Add summary numbers at the top", "Publish it free on shinyapps.io"] }
  ]
};
})();
