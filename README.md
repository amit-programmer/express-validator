# Express Validator




This is a simple **Node.js + Express** project that demonstrates how to use the **express-validator** package to validate user input during registration (like `username`, `email`, and `password`).


## 🚀 GitHub Repository

**Clone this repository using the following command:**
```bash
git clone https://github.com/amit-programmer/express-validator.git
````



---

## 📦 Installed Packages

| Package               | Version | Purpose                                                          |
| --------------------- | ------- | ---------------------------------------------------------------- |
| **express**           | ^5.1.0  | To create and manage the Node.js web server and API routes.      |
| **express-validator** | ^7.3.0  | To perform validation and sanitization on incoming request data. |

---

## 📂 Project Structure

```
express-validator/
├── middleware/
│   └── validator.middleware.js   # Contains validation logic for routes
├── app.js                        # Main Express app setup with routes
├── package.json                  # Project metadata and dependencies
└── README.md                     # Project documentation
```

---

## 🧠 File Descriptions

### **1. package.json**

Defines the project configuration and dependencies.

* `express` → Handles the server and API routes.
* `express-validator` → Used to validate user inputs easily.
* `"type": "commonjs"` → Enables use of `require()` syntax.

---

### **2. app.js**

Main entry point of the app.

**Responsibilities:**

* Imports Express and custom middleware.
* Parses incoming JSON data using `express.json()`.
* Defines the `/register` POST route with validation middleware.
* Starts the server on port **3000**.

Example route:

```js
app.post("/register", validator.validateRegistration, (req, res) => {
  res.status(201).json({ message: "User registered successfully" });
});
```

---

### **3. middleware/validator.middleware.js**

Contains all validation logic for request data using **express-validator**.

**Validations performed:**

* `username` → Must be a string with at least 3 characters.
* `email` → Must match a valid email format.
* `password` → Must be at least 6 characters long.

If validation fails, it returns a response like:

```json
{
  "errors": [
    {
      "type": "field",
      "msg": "Invalid email format",
      "path": "email",
      "location": "body"
    }
  ]
}
```

---

## ⚙️ How to Run the Project

### Step 1️⃣ — Clone the repo

```bash
git clone https://github.com/amit-programmer/express-validator.git
```

### Step 2️⃣ — Navigate into the folder

```bash
cd express-validator-example
```

### Step 3️⃣ — Install dependencies

```bash
npm install
```

### Step 4️⃣ — Start the server

```bash
node app.js
```

Your server will now be running on 👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🧪 Test API (Using Postman or curl)

### POST `/register`

**Request body:**

```json
{
  "username": "amit",
  "email": "amit@example.com",
  "password": "secret123"
}
```

✅ **Valid Input →**

```json
{
  "message": "User registered successfully"
}
```

❌ **Invalid Input Example →**

```json
{
  "errors": [
    {
      "msg": "Invalid email format",
      "path": "email",
      "location": "body"
    }
  ]
}
```

---

## 💡 Key Points

* `express-validator` makes input validation clean and easy.
* Always validate user input to prevent security issues.
* Keep your validation logic modular in a `middleware/` folder.
* Add `try...catch` blocks in real-world apps for better error handling.

---

## 🧰 Future Enhancements

* Add **login route validation**.
* Implement **JWT authentication**.
* Add **database connection (MongoDB or PostgreSQL)**.
* Create reusable **validation schemas** for different routes.

---

## 👨‍💻 Author

**amit-programmer**
Full-Stack Developer | Passionate about Node.js & Express



