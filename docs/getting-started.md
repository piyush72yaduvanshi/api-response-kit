# Getting Started

This guide will help you integrate API Response Kit into your Express.js application.

## Step 1: Install Package

```bash
npm install response-kit
```

---

## Step 2: Import Package

### CommonJS

```js
const response = require("response-kit");
```

### ESM

```js
import response from "response-kit";
```

---

## Step 3: Create Express Server

```js
const express = require("express");
const response = require("response-kit");

const app = express();

app.get("/", (req, res) => {
  response.success(
    res,
    {
      project: "API Response Kit"
    },
    "Server Running Successfully"
  );
});

app.listen(5000);
```

---

## Step 4: Run Application

```bash
node app.js
```

Visit

```text
http://localhost:5000
```

Response

```json
{
  "success": true,
  "message": "Server Running Successfully",
  "data": {
    "project": "API Response Kit"
  }
}
```

---

## Next Steps

* Learn Success Responses
* Learn Error Responses
* Learn Validation Errors
* Learn Pagination
