# Why the Revealing Module Pattern property won't update (and how to fix it)

by Abdulganiy Adeleke, published on Apr 13, 2026

## What You'll Learn

In this tutorial, you'll learn why the Revealing Module Pattern fails to update and how to fix it. This tutorial is designed for developers who are comfortable with **Closures** and **IIFEs** but want to dive deeper into the nuances of the **Revealing Module Pattern.**

## Introduction

In JavaScript, data is divided into two categories: **primitive** types (Number, String, Boolean, Null, Undefined, Symbol, and BigInt) and **non-primitive** types (Objects, Arrays, and Functions).

When variables are assigned to other variables, they behave differently based on these categories. **Primitives** use **pass-by-value**, whereas **non-primitives** use **pass-by-reference**.

In **pass-by-value**, when a primitive variable is assigned to another, a completely independent copy of the value is created. Consequently, any changes made to the new variable do not affect the original.

To illustrate **pass-by-value**, observe how the original variable remains unchanged here.

```javascript
// Initialize a primitive variable (Number) with the value 5
let number = 5;

// set a new variable "newNumer" to "number"
// 'newNumber' gets a separate, independent copy of the value 5
let newNumber = number;

// Reassign 'number' to 3 (this does NOT affect 'newNumber')
number = 3;

// Logs 3; reflects the reassignment above
console.log(number);

// Logs 5; 'newNumber' kept its own original copy of the value
console.log(newNumber);
```

Conversely, in **pass-by-reference**, when a non-primitive variable is assigned to another, JavaScript copies the **reference (memory address)** rather than the actual data. Because both variables point to the same location in memory, any changes made to the new variable will directly affect the original.

You can see **pass-by-reference** in action here, where modifying one variable affects the other.

```javascript
// Initialize an object(Non-primitive data type) with properties for username and userID
let user = {username: "John", userID: 5 };

// set a variable "tom" equal to "user" object
// This copies the reference of 'user' to 'tom' (both variables now point to the same object in memory)
let tom = user;

// Modify a property via the 'tom' reference
tom.userID = 0;

// Logs 0; 'tom' reflects the change made above
console.log(tom.userID);

// Logs 0; 'user' is also changed because objects are passed by reference, not by value
console.log(user.userID);
```

## Prerequisites

To follow along with this tutorial, make sure you have:

- a code editor (VS Code recommended).
- [**VS Code live server extension.**](https://www.geeksforgeeks.org/installation-guide/how-to-enable-live-server-on-visual-studio-code/)

If you do not have VS Code installed, you may use any code editor of your choice as long as you can view console output.

## Create a simple Calculator

Let's get started by creating a console-based simple calculator.

Open your code editor and create a JavaScript file named `calculator.js` .

Then populate the file with the code below:

```javascript
const calculator = (() => {
    // Declare a variable 'lastResult' initialized to 0
    let lastResult = 0;

    // Define the 'add' function, update 'lastResult', and return it
    const add = (a, b) => {
      lastResult = a + b;
      return lastResult;
    };

    // Define the 'subtract' function, update 'lastResult', and return it
    const subtract = (a, b) => {
      lastResult = a - b;
      return lastResult;
    };

    // Define the 'multiply' function, update 'lastResult', and return it
    const multiply = (a, b) => {
      lastResult = a * b;
      return lastResult;
    };

    // Define the 'divide' function, update 'lastResult', and return it
    const divide = (a, b) => {
      lastResult = a / b;
      return lastResult;
    };

    // Return an object containing the functions and the current value of 'lastResult'
    return { add, subtract, multiply, divide, lastResult };
  })();

  // Call the 'add' method with 3 and 5, then log the result
  console.log(calculator.add(3, 5));

  // Log the 'lastResult' property of the 'calculator' object
  console.log(calculator.lastResult);

  // Call the 'subtract' method with 3 and 5, then log the result
  console.log(calculator.subtract(3, 5));

  // Log the 'lastResult' property of the 'calculator' object
  console.log(calculator.lastResult);

```

In the code above, we created an IIFE that returns an object containing the functions needed for basic arithmetic operations(addition, subtraction, multiplication, and division) and the `lastResult` variable to fetch the last computed result.

Each function performs the corresponding operations, stores the result in the `lastResult` variable, and returns it.

To test our code, we call and log the output of both the add and subtract methods, and log the value of the `lastResult` variable after each instance.

Once you have the VS Code runner extension installed, you should see a **play** icon similar to the one shown below.

Click on the icon to run your code.

![This sreenshot shows how to run the javaScript code using the play button ](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/1899bc4f-983d-4e78-aef4-2331128a5c7e.jpg)

Your output should look like this:

![This screenshot shows the output with lastResult not updating.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/fb004c73-2957-4634-b206-46cd6cc071d2.jpg)

From our output, we see that `lastResult` is not updating.

To understand what went wrong, let us look at how things run under the hood.

### **How the Property Return Breaks the Link**

When you return the object literal `{ ..., lastResult }` as we did earlier, the following happens in memory:

1. **Initialization:** The calculator IIFE executes. Inside its closure memory, a space is allocated for the local variable `lastResult`. It is currently set to `0`.

   ![The infographic shows the initializtion process.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/caec81ef-bf87-4cf1-a927-ddaeebf8e0f3.png)
2. **The Return Statement:** JavaScript evaluates the return object. It sees `lastResult: lastResult`.

   ![The infographic shows the IIFE return process.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/32e71d91-5c41-489a-8e62-fbefff9a5226.png)
3. **Primitive Copy:** Since `lastResult` is a **Number** (a primitive), JavaScript performs a **Pass-by-Value** copy. It takes the *current bit-pattern* of `0` and places it into a **new memory slot** belonging to the `calculator` object.

   ![The infographic shows the pas by value process.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/70c22ed5-ce86-42b8-9b63-a26e6d38702b.png)
4. **The Break:** The link is now severed. You have two separate spots in memory:
   - The **Private Variable Slot** (used by the functions).
   - The **Object Property Slot** (returned by the `calculator` object).

     ![The infographic shows 2 seperate slots created in memory.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/68f8f4f5-0b17-48c6-9e88-187ba9392015.png)
5. **The Mutation:** When `add(3, 5)` runs, it updates the **Private Variable Slot** to `8`. The **Object Property Slot** remains untouched, still holding its original copy.

![this infographic shows how the function call updates the private variables.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/46cb53d7-67c3-4c66-90b1-372a21427908.png)

1. **The Output:** When `console.log(calculator.lastResult)` runs, it reads the Object property slot, and not the private variable slot, hence the **stale value**.

   ![The infographic shows how the output is returned.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/2711e716-1654-47bc-a73e-255e2705753e.png)

## How to Fix the Stale Value Problem

To fix the Issue, we need to return a public method instead.

Copy and replace your existing `calculator.js` content with the following, and save it.

```javascript
const calculator = (() => {
    // Declare a private variable 'lastResult' initialized to 0
    let lastResult = 0;

    // Define the 'add' function, update 'lastResult', and return it
    const add = (a, b) => {
      lastResult = a + b;
      return lastResult;
    };

    // Define the 'subtract' function, update 'lastResult', and return it
    const subtract = (a, b) => {
      lastResult = a - b;
      return lastResult;
    };

    // Define the 'multiply' function, update 'lastResult', and return it
    const multiply = (a, b) => {
      lastResult = a * b;
      return lastResult;
    };

    // Define the 'divide' function, update 'lastResult', and return it
    const divide = (a, b) => {
      lastResult = a / b;
      return lastResult;
    };

    const getLastResult = () => lastResult;

    // Return an object containing the functions and the current value of 'lastResult'\\
    return { add, subtract, multiply, divide, getLastResult};
  })();

  // Call the 'add' method with 3 and 5, then log the result
  console.log("3 + 3 = ",calculator.add(3, 5));

  // Log the 'lastResult' property of the 'calculator' object
  console.log("Last Computed Result is ", calculator.getLastResult());

  // Call the 'subtract' method with 3 and 5, then log the result
  console.log("3 - 5 = ", calculator.subtract(3, 5));

 // Log the 'lastResult' property of the 'calculator' object
  console.log("Last Computed Result is ", calculator.getLastResult());

```

In the newly updated code, we made the following changes to the IIFE:

1. Create a new method `getLastResult` that returns the latest value of the `lastResult` variable.
2. Replace `lastResult` with `getLastResult` method in the return statement.

To test our updated code, we call and log the output of both the add and subtract methods, and log the value of the `getLastResult()` method after each instance.

Click on the **play** icon to run the updated code.

![This sreenshot shows how to run the javaScript code using the play button ](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/cc0cab30-c314-432d-916e-9c09e00cbdc0.jpg)

Your output should look like this:

![This screenshot shows the output with the correct lastResult value.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/5000a7a3-9ec4-46b3-894d-a91608e7c058.jpg)

`lastResult` now updates as intended and is **private**, ensuring it cannot be modified by **external** code.

Again, let us look at the memory behavior behind this.

### How using Private Methods Solves the Issue

When you use a method to access the variable, the memory behavior changes:

1. **Initialization:** Same as before; the local variable `lastResult` is created in the closure memory.

   ![The infographic illustrate the initialization process.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/62a6469a-a8c6-4875-b1af-4497d282220d.png)
2. **Return Statement:** Instead of a value, you return a function: `getLastResult: () => lastResult`.

   ![The infographic shows how the returned statement is interpreted.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/1441540c-5c33-4ab1-a69d-b8f42bf51eef.png)
3. **The "Live" Reference:** This function holds a **Reference** to the Environment Record (the closure scope). It doesn't copy the value; it keeps a "pointer" to the scope where `lastResult` lives.

   ![The infographi shows how memory handles the variables.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/40d83e06-2994-4bfd-af6d-29ee448994cb.png)
4. **The Mutation:** When `add(3, 5)` runs, it updates the variable in the closure scope to `8`.

   ![this infographic shows how the function call updates the variables.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/a4e82eb9-14d5-4606-8fe0-713e0639b996.png)
5. **The Output:** When you call `calculator.getLastResult()`, the engine "hops" through the reference into the closure scope, reads the **current** value stored in that specific memory slot, and returns `8`.

   ![The infographic shows how the method call access the memory and give output.](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/fbaf3f63-4011-4b3a-947b-c6fe01ccbdaa.png)

## Summary

In this tutorial, you learned how to:

- Correct the link between **private state** and **publicly exposed properties**.
- Access private variables through **public methods** to ensure they remain protected while remaining functional.

If you find this tutorial helpful, you can connect with me on [X](https://x.com/0xDezman) for more content like this.
