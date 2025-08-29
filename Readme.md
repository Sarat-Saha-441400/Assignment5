1.	What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
These are all ways to grab HTML elements using JavaScript, but they work differently.
•	getElementById: The fastest and most specific. It grabs one single element that matches a unique ID. Think of it like looking for a person by their unique national ID number.
•	getElementsByClassName: This grabs all elements that share the same class name. It returns them in a live list. It’s like asking for everyone in a room wearing a red shirt.
•	querySelector: A flexible way to find the very first element that matches any CSS selector you give it (like #id, .class, or div > p).
•	querySelectorAll: Similar to querySelector, but it grabs all elements that match the CSS selector and returns them in a static list.

2.How do you create and insert a new element into the DOM?

         Creating and adding an element to your webpage is a two-step process:
1.	Create It: First, you make the element in JavaScript's memory using document.createElement().
1.	const myDiv = document.createElement('div'); myDiv.textContent = 'Hello World!'; 

2.	Append It: Then, you tell JavaScript where to put it on the actual webpage by selecting a parent and using appendChild().
1.	const parent = document.getElementById('main-container'); parent.appendChild(myDiv);

3.What is Event Bubbling and how does it work?
Event Bubbling
Event bubbling is how events travel up the DOM tree. When you click on an element (like a button), the event starts there, then "bubbles up" to its parent, then its grandparent, and so on, all the way to the top. 
Imagine you have a button inside a box, and that box is inside a bigger box. If you click the button, the click event fires on:
1.	The button itself.
2.	Then the first box.
3.	Then the bigger box.
This chain reaction happens automatically.

4.What is Event Delegation in JavaScript? Why is it useful?
Event Delegation
Event delegation is a clever trick that uses event bubbling. Instead of putting an event listener on every single child element, you put just one listener on the parent.
When an event bubbles up from a child, the parent "catches" it and can figure out which child it came from using event. Target.
        Why is it useful?
•	It's efficient. One listener is much better for performance than hundreds.
•	It works on new elements. If you add more children later, you don't need to add new listeners—the parent will handle them automatically.

5.What is the difference between preventDefault() and stopPropagation() methods?
These two methods both control how events behave, but they solve different problems.
•	event.preventDefault(): This stops the browser's default action. For example, it can stop a link from taking you to a new page or stop a form from submitting when you click a button. It prevents the consequence of the event.
•	event.stopPropagation(): This stops event bubbling. It prevents the event from traveling up to parent elements. It stops the event's journey up the DOM tree.
