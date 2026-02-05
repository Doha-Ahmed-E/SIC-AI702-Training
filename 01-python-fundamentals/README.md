# Python Fundamentals

## Overview
This section demonstrates fundamental Python programming concepts with a focus on Object-Oriented Programming (OOP) principles.

## Project: Library Management System

### Description
A complete library management system implemented using Python OOP principles. The system manages books with full CRUD operations, review management, and data validation.

### Features
- **Book Management**: Create, read, update, and delete book records
- **Review System**: Add and display good/bad reviews for books
- **Data Validation**: Input validation for book attributes
- **Object-Oriented Design**: Clean class structure with encapsulation

### Key Concepts Demonstrated
- Classes and Objects
- Encapsulation and Data Hiding
- Methods and Attributes
- Dynamic Attribute Updates using `**kwargs`
- List Comprehension
- String Formatting

### Files
- `Task-1(python fundamentals).ipynb` - Main implementation notebook

### Code Highlights

```python
class Book:
    def __init__(self, id, name, field, num_papers, writer, 
                 publisher, publish_year, borrowed_price, 
                 is_borrowed=False, rate=0):
        # Initialization with validation
        
    def update_info(self, **kwargs):
        # Dynamic attribute updates
        
    def add_review(self, review_text, review_type):
        # Review management system
```

### How to Run

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](YOUR_COLAB_LINK_HERE)

Or locally:
```bash
jupyter notebook "Task-1(python fundamentals).ipynb"
```

### Learning Outcomes
- ✅ Understanding of Python OOP principles
- ✅ Clean code organization and structure
- ✅ Data validation and error handling
- ✅ Working with collections and data structures

---

### Skills Tags
`Python` `OOP` `Data Structures` `Clean Code` `Algorithm Design`
