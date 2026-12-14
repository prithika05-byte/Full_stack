# Full Stack Development -- Framework Installation and Implementation

## 1. MongoDB

**Aim:** To download, install and configure MongoDB for storing and
managing database records.

**Software Required:** MongoDB Community Server, MongoDB Shell
(mongosh).

**Download:** - [MongoDB Community
Server](https://www.mongodb.com/try/download/community) - [MongoDB
Shell](https://www.mongodb.com/try/download/shell)

**Procedure:** 1. Open the official MongoDB website. 2. Select Windows
as the operating system. 3. Select the MSI package. 4. Download and run
the installer. 5. Accept the licence agreement. 6. Select Complete
installation. 7. Install MongoDB as a Windows service. 8. Click Install
and finish the setup. 9. Install MongoDB Shell separately if required.
10. Open Command Prompt and type `mongosh`. 11. Check whether MongoDB
Shell is connected successfully.

**Implementation:**

``` javascript
use college

db.createCollection("student")

db.student.insertOne({
    id: 1,
    name: "Prithika",
    department: "CSE"
})

db.student.find()
```

**Observation:** MongoDB was successfully installed and a student
collection was created to store records.

------------------------------------------------------------------------

## 2. Express.js

**Aim:** To install and implement Express.js for developing web
applications and APIs.

**Software Required:** Node.js, VS Code.

**Download:** [Express.js Official Website](https://expressjs.com/)

**Procedure:** 1. Install Node.js from its official website. 2. Open
Visual Studio Code. 3. Create a folder named `express-project`. 4. Open
the folder in VS Code. 5. Open the terminal. 6. Type the following
commands:

``` bash
npm init -y
npm install express
```

7.  Create a file named `server.js`.
8.  Write the following program.

**Implementation:**

``` javascript
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express.js');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

9.  Run the program:

``` bash
node server.js
```

10. Open `http://localhost:3000` in the browser.

**Observation:** Express.js was successfully installed and a simple web
server was created.

------------------------------------------------------------------------

## 3. Angular

**Aim:** To download, install and implement Angular for developing
dynamic web applications.

**Software Required:** Node.js, npm, Angular CLI, VS Code.

**Download:** [Angular Official Website](https://angular.dev/)

**Procedure:** 1. Install Node.js. 2. Open Command Prompt or VS Code
terminal. 3. Check Node.js installation:

``` bash
node -v
npm -v
```

4.  Install Angular CLI:

``` bash
npm install -g @angular/cli
```

5.  Create a new Angular project:

``` bash
ng new my-angular-app
```

6.  Move into the project folder:

``` bash
cd my-angular-app
```

7.  Start the Angular application:

``` bash
ng serve --open
```

8.  The Angular application will open in the browser.

**Implementation:**

``` typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: '<h1>Welcome to Angular</h1>'
})
export class AppComponent {
}
```

**Observation:** Angular CLI was successfully installed and a basic
Angular application was created and executed.

------------------------------------------------------------------------

## 4. Node.js

**Aim:** To download, install and implement Node.js for executing
JavaScript outside the web browser.

**Software Required:** Node.js, VS Code.

**Download:** [Download Node.js](https://nodejs.org/en/download)

**Procedure:** 1. Open the official Node.js website. 2. Select the LTS
version. 3. Download the Windows Installer (.msi). 4. Run the downloaded
installer. 5. Accept the licence agreement. 6. Select the default
installation options. 7. Click Install. 8. Complete the installation. 9.
Open Command Prompt. 10. Check the installation using:

``` bash
node -v
npm -v
```

**Implementation:**

1.  Create a file named `app.js`.
2.  Enter the following code:

``` javascript
console.log("Welcome to Node.js");

let name = "Prithika";

console.log("Student Name: " + name);
```

3.  Save the file.
4.  Open the terminal.
5.  Execute:

``` bash
node app.js
```

**Output:**

``` text
Welcome to Node.js
Student Name: Prithika
```

**Observation:** Node.js was successfully installed and JavaScript code
was executed using the Node.js runtime environment.

------------------------------------------------------------------------

## 5. React.js

**Aim:** To install and implement React.js for developing interactive
user interfaces.

**Software Required:** Node.js, npm, VS Code.

**Download:** [React Official Website](https://react.dev/)

**Procedure:** 1. Install Node.js. 2. Open Visual Studio Code. 3. Create
a folder for the React project. 4. Open the terminal. 5. Create a React
project using Vite:

``` bash
npm create vite@latest my-react-app -- --template react
```

6.  Move into the project folder:

``` bash
cd my-react-app
```

7.  Install the required packages:

``` bash
npm install
```

8.  Start the React application:

``` bash
npm run dev
```

9.  Open the local URL displayed in the terminal.

**Implementation:**

Open `src/App.jsx` and enter:

``` jsx
function App() {
  return (
    <div>
      <h1>Welcome to React.js</h1>
      <p>My First React Application</p>
    </div>
  );
}

export default App;
```

**Observation:** React.js was successfully installed and a simple user
interface was created.

------------------------------------------------------------------------

## 6. Comparison of Full Stack Technologies

  -----------------------------------------------------------------------
  Technology              Type                    Purpose
  ----------------------- ----------------------- -----------------------
  MongoDB                 NoSQL Database          Stores data

  Express.js              Backend Framework       Creates APIs and server
                                                  applications

  Angular                 Frontend Framework      Develops web interfaces

  Node.js                 JavaScript Runtime      Executes JavaScript
                                                  outside browser

  React.js                UI Library              Creates interactive
                                                  user interfaces
  -----------------------------------------------------------------------

## Result

Thus, MongoDB, Express.js, Angular, Node.js and React.js were studied,
installed and implemented successfully. These technologies are used in
modern full-stack web development.

## Important Note

-   **Node.js** is a runtime environment.
-   **MongoDB** is a database.
-   **Express.js** is a backend framework.
-   **Angular** is a frontend framework.
-   **React.js** is a UI library.

## Practical Record Format

Write each technology separately using these headings:

1.  Aim
2.  Software Requirements
3.  Download Link
4.  Procedure
5.  Implementation
6.  Output
7.  Observation
8.  Result
