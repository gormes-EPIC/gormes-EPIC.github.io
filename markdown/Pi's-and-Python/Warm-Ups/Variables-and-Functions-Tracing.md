**Instructions:** Use these six functions for every snippet below. Write your answers on your whiteboard.

```python
def mystery1(x):
    return x * 2 + 5

def mystery2(x):
    return x ** 2 - 3

def mystery3(x):
    return (x + 7) / 2

def mystery4(x):
    return x * x * x - x

def mystery5(x):
    return (x - 1) * (x + 1)

def mystery6(x):
    return x % 5 + 10
```

## Vocabulary Check

1. For the function `mystery4`, what is that function's **argument**?
2. What does it mean to **call a function**?

## Trace the Snippets

Trace each snippet one line at a time. Keep track of each variable's value, then write what it prints.

### Snippet 1

```python
x = 2
y = 5
x = mystery1(x)
y = mystery3(y)
x = y - x
print(x, y)
```

### Snippet 2

```python
p = 1
q = 6
temp = p
p = mystery5(q)
q = mystery1(temp)
print(p, q)
```

### Snippet 3

```python
v = 10
v = mystery3(mystery1(v))
print(v)
```

### Snippet 4

```python
total = 0
total = mystery1(total)
total = mystery1(total)
total = mystery6(total)
print(total)
```

### Snippet 5

```python
a = 2
b = 3
a = mystery2(a)
b = mystery4(b)
a = a + b
b = mystery5(a)
print(a, b)
```
