# How to Fix Form Validation UX: Switching from :invalid to :user-invalid

by Abdulganiy Adeleke, published on Feb 16, 2026

## Overview

In this tutorial, you'll learn how to fix Form **premature validation errors** common with `:valid` and `:invalid` CSS pseudo-classes by using the modern `:user-valid` and `:user-invalid` pseudo-classes.

This ensures users only see validation messages *after* they finish interacting with a field.

## Background

### Browser Support

As of late 2023, `:user-invalid` and `:user-valid` are part of **Baseline**, meaning they are supported in the stable versions of all major evergreen browsers:

| **Browser** | **Minimum Version** | **Source** |
| --- | --- | --- |
| **Chrome** | 119+ | [Chrome Status](https://chromestatus.com/metrics/webfeature/timeline/popularity/75) |
| **Firefox** | 88+ | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid) |
| **Safari** | 16.5+ | [WebKit Blog](https://webkit.org/blog/14154/webkit-features-in-safari-16-5/) |
| **Edge** | 119+ | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid) |

For users on legacy browsers, the form keeps the default styling and loses the delayed validation logic.



**Global Usage:** As of early 2026, over **91% of global users** can view these styles. You can check the latest real-time data on [**Can I Use... :user-invalid**.](https://caniuse.com/mdn-css_selectors_user-invalid)

### Why required fields fail on load

HTML input fields marked as `required` assume the **invalid** state by default because the browser applies CSS selectors as soon as it parses the **Document Object Model**, any styling tied to `:invalid` or `:valid` selector triggers on **page load**, effectively blaming the user for an error before they have even had a chance to type. (as seen in the media below).

![This gif shows depicts the premature validation problem as it both required input are egarded as invalid on page load.](https://cdn.hashnode.com/res/hashnode/image/upload/v1770915832825/1aa98e1a-2cc4-4cd8-b4ac-2fc9fbf05287.gif)

The modern `:user-invalid` pseudo-class (and its counterpart `:user-valid`) solves this by only matching an element **after significant user interaction**. It typically waits until:

1. The user has changed the input and moved focus away (blur).
2. The user has attempted to submit the form.

This delay ensures that error styling only appears when it is helpful—after the user has actually finished their attempt at filling the field.



**Note:** Throughout this tutorial , a green border around the input field denote a `valid` state, while a red border denotes an `invalid` state.

## Prerequisites

To follow along with this tutorial, make sure you have:

- a basic understanding of HTML forms and CSS `:valid` and `:invalid` pseudo-classes.
- a code editor (VS code recommended).
- [VS Code live server extension](https://www.geeksforgeeks.org/installation-guide/how-to-enable-live-server-on-visual-studio-code/)

## Project structure

Create a folder called `form-validation` and within this folder, create two files, `index.html` and `styles.css` .

your file structure should look like this:

```plaintext
form-validation/
├── index.html
└── styles.css
```

## Implementing User-Triggered Validation

Let's get started by populating our `index.html` file with the following:

```xml
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles.css" />
    <title>Basic Form</title>
</head>
<body>
    <form action="#" method="get">
        <div>
          <label for="email">Email</label>
        </div>
        <input type="email" id="email" name="email" required>

        <div>
          <label for="website">Website</label>
        </div>
        <input type="url" id="website" name="website" required>

        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
</body>
</html>
```

In the codeblock above, we added a `form` element which contains two `label` elements each wrapped in a `div` , two `input` elements both with the `required` tag and a submit `button`.

Now let's style it with CSS:

```css
/* Center the form and set a readable width */
form {
    margin: 40px auto;
    width: 400px;
}

/* Style the base inputs for a consistent look */
input {
    border: 2px solid #000;
    margin-bottom: 15px;
    padding: 5px;
    border-radius: 5px;
    outline: none; /* Removes the default browser highlight */
}

/*
  CAUTION: This selector causes premature validation.
  It turns the border red as soon as the page loads if
  the field is required but empty.
*/
input:invalid {
    border-color: red;
}

/*
  This turns the border green immediately if the field
  is optional or matches the requirements.
*/
input:valid {
    border-color: green;
}
```

Next, click on **Go Live** in the bottom right corner of your VS Code editor to launch to live server:

![This screenshot shows how to activate live server in VS Code editor](https://cdn.hashnode.com/res/hashnode/image/upload/v1770929117464/4295c7ce-8a11-4610-b869-fafea0d23cf6.png)

With HTML and CSS above, your output should look like this:

![This screenshot shows the code output with the premature validation](https://cdn.hashnode.com/res/hashnode/image/upload/v1770930652067/904a0254-81bf-49f2-8848-d4ce7790e0f3.png)

Both fields still look red on load, before the user types.

The `:user-valid` and `:user-invalid` pseudo-classes solve this.

Now, open your `styles.css` file and replace both `:valid` and `:invalid` with `:user-valid` and `:user-invalid` respectively.

your `styles.css` file should now look like this:

```css
/* Center the form and set a readable width */
form {
    margin: 40px auto;
    width: 400px;
}

/* Style the base inputs for a consistent look */
input {
    border: 2px solid #000;
    margin-bottom: 15px;
    padding: 5px;
    border-radius: 5px;
    outline: none; /* Removes the default browser highlight */
}

/*
  THE FIX: This only triggers AFTER the user interacts.
  The border stays neutral until the user types something
  incorrect and moves focus away, or tries to submit.
*/
input:user-invalid {
    border-color: red;
    background-color: #fff0f0; /* Optional: adds a light red tint for clarity */
}

/*
  This only triggers success feedback once the user
  has successfully completed the input requirements.
*/
input:user-valid {
    border-color: green;
    background-color: #f0fff0; /* Optional: adds a light green tint for clarity */
}
```

Save the `styles.css` file to auto-refresh your browser and your output should look like this:

![The input fields in a neutral state.](https://cdn.hashnode.com/res/hashnode/image/upload/v1770934916745/4025b8f2-ee86-4613-a3e4-e19f0b2f0e65.png)

Now, both form input are in **neutral** state after page load.

Click on the **submit** button (with both input fields empty). The **invalid** state triggers when you tries to submit or type in something incorrect , and the input `border-color` changes to red as seen in below:

![The input fields in the invalid state.](https://cdn.hashnode.com/res/hashnode/image/upload/v1770936446641/03936e2c-bac4-42b8-b4e2-e6605efd86de.gif)

Lastly, fill both input fields with the following details(both without quotes):

1. "[example@gmail.com](mailto:example@gmail.com)" or any valid email as the email.
2. "<https://example.com>" or any valid URL as the website.

Your final output should look like this:

![Image showing the final validated output ](https://cdn.hashnode.com/uploads/covers/698dbf71a30c1664f78dacf9/6d153a8d-929e-4442-ad6e-f490ae81db5b.png)

The form no longer shows red on load.

## Summary

In this tutorial, you have learnt how to address premature form validation issues caused by the CSS pseudo-classes :valid and :invalid. By using the modern `:user-valid` and `:user-invalid` pseudo-classes, the browser shows validation feedback only after the user interacts with the field, not on page load.

If you have any questions or need further clarification, please don't hesitate to reach out. Your feedback is always valued and appreciated! Connect with me on [X](https://x.com/0xDezman) for more updates and discussions.

Thank you for reading, and I look forward to seeing you next time!
