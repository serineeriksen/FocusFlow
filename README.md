# FocusFlow 

###### Computer Programming
###### Serine Iren Eriksen
###### Erasmus Fall 26

## Live website
[Open FocusFlow](https://serineeriksen.github.io/FocusFlow/focus_flow/)

## Introduction 
The purpose of FocusFlow is to help students stay focused, organize their study time and improve productivity. The application is based on the Pomodoro technique, which divides study time into focus sessions and short breaks.

Users can start, pause and reset the timer, customize study sessions, organize tasks and track their progress. The website also includes a light and dark mode. 

The goal of this project is to create a simple and user-friendly website while developing practical programming skills for myself.

## Methodology 
FocusFlow was developed using HTML, JavaScript and CSS in Visual Studio Code (VS Code). Each technology has a specific purpose in the development process:


HTML: Is used to create the structure and content of the website, including the timer display, buttons and input fields. 

CSS: Is used to design the website, including the layout, colors, fonts and visual elements. 

JavaScript: Is used to implement the interactive functions, such as the countdown timer, customizable study sessions, the to-do list, progress tracking and theme switching.


The project was developed step by step, with individual functions being implemented and tested throughout the development process. The application is entirely frontend-based, without a backend or permanent data storage.



## Code 
### HTML - Website structure
HTML defines the structure and content of FocusFlow. The website is divided into several main sections:

**Header**: Contains the logo, website name and theme switch button.
**Introduction**: Presents the purpose of the website. 
**Pomodoro timer**: Contains the countdown display, progress circle and control buttons.
**Timer settings**: Allows users to customize the focus and break duration. 
**To-do list**: Allows users to add, complete and delete tasks, and track their progress.
**Footer**: Contains a motivational message and the application name. 


### CSS-Design and layout
CSS is used to create a clean, simple and user-friendly design. The website has a combination of sage green and cream colors to create a calm study environment.

The main design elements include:
**Layout**: Flexbox is used to position the timer and to-do list next to each other.
**Colors and typography**: Consistent colors and fonts create a unified design. 
**Buttons**: Rounded corners, hover effects and transitions improve user interaction. 
**Progress indicators**: A circular timer and a horizontal progress bar visualize progress. 
**Light and dark mode**: Different CSS rules are applied depending on the selected theme. 


### JavaScript-Functionality
JavaScript is used to make the website interactive and implement its main functions. Event listeners are used to respond to user interactions, such as clicking buttons and completing tasks.

**Countdown timer**
The timer uses setInterval() to decrease the remaining time every second. The functions startTimer(), pauseTimer() and resetTimer() allow the user to control the countdown. When the timer reaches zero, it stops and the website displays a notification.

**Focus and break mode**
The changeMode() function allows the user to switch between focus and break sessions. The default duration is 25 minutes for focus sessions and 5 minutes for breaks. 

**Progress circle**
The updateDisplay() function updates the remaining time and the circular progress indicator. The progress is calculated by dividing the remaining time by the total session duration. 

**Timer settings**
The applySettings() function allows users to customize the focus and break duration. Input validation ensures that only positive whole numbers are accepted. 

**To-do list**
The addTask() function dynamically creates new HTML elements. Users can add, complete and delete tasks. Completed tasks are displayed with a line through the text. 

**Task progress**
The updateTaskCounter() function calculates the percentage of completed tasks and updates the progress bar and task counter. 

**Light and dark mode**
The theme is changed using classList.toggle(), which adds or removes the dark mode class from the HTML body. The corresponding CSS rules change the appearance of the website. 



## Result
The website was tested manually throughout the development process to identify errors and ensure that all functions worked as intended.
All tested functions are now working as intended. The result is a functional and user-friendly website that combines time management and task organization. 

### Limitations
The application does not include a backend or permanent data storage. Therefore, tasks, timer settings and theme preferences are reset when the page is refreshed. The website was designed and tested primarily for desktop use. 



## Conclusion 
The goal of this project was to develop a simple and user-friendly website that helps students manage their study time and organize their tasks. 
Through the development of FocusFlow, I gained practical experience with HTML, CSS and JavaScript. I also developed a better understanding of how these technologies work together to create an interactive website.

