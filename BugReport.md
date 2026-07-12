# Bug Report

## Project: Task Management Application

---

## BUG-001: Edit Task Functionality is Missing

**Area:** Task Management
**Severity:** High
**Type:** Functional Bug

### Description

After creating a task, there is no option available to edit the task title or description. Users cannot modify existing task details.

### Steps to Reproduce

1. Login to the application.
2. Create a new task.
3. Try to modify the task title or description.
4. Check available actions on the task.

### Expected Result

User should be able to edit an existing task title and description.

### Actual Result

No edit functionality is available. There is no Edit button or option to modify existing tasks.

### Impact

Users cannot correct mistakes or update existing task information.

---

## BUG-002: Validation Message Does Not Clear After Entering Valid Title

**Area:** UI Validation
**Severity:** Medium
**Type:** Validation Bug

### Description

When the user tries to create a task without entering a title, the validation message appears. After entering a valid title, the validation message remains visible.

### Steps to Reproduce

1. Login to the application.
2. Leave the task title field empty.
3. Click on Add Task.
4. Observe the validation message.
5. Enter a valid task title.

### Expected Result

Validation message should disappear immediately after entering a valid title or after successful task creation.

### Actual Result

Validation message remains visible until the page is refreshed.

### Impact

Creates confusion for users and gives incorrect validation feedback.

---

## BUG-003: Duplicate Task Creation Allowed

**Area:** Task Validation / Business Logic
**Severity:** Medium
**Type:** Functional Bug

### Description

Application allows users to create multiple tasks with the same title and description without any duplicate validation.

### Steps to Reproduce

1. Login to the application.
2. Create a task with:

   * Title: Test Task
   * Description: Sample Description
3. Click Add Task.
4. Create another task with the same title and description.
5. Click Add Task.

### Expected Result

Application should prevent duplicate tasks or display a warning message.

### Actual Result

Multiple identical tasks are created successfully.

### Impact

Creates duplicate records and makes task management difficult.

---

## BUG-004: Login Allows Submission with Empty Email/Password Without Proper Validation

**Area:** API Authentication / Validation
**Severity:** Medium
**Type:** API Error Handling Bug

### Description

Login API returns an authentication error when mandatory fields are empty instead of returning a validation error.

### Steps to Reproduce

1. Open Postman.
2. Send login request:

**Endpoint:**

```
POST /auth/login
```

**Request Body:**

```json
{
  "email": "",
  "password": ""
}
```

3. Click Send.

### Expected Result

API should validate mandatory fields and return:

```
400 Bad Request
```

with an appropriate validation message.

Example:

```json
{
  "error": "Email and password are required"
}
```

### Actual Result

API returns:

```
401 Unauthorized
```

Response:

```json
{
  "error": "Invalid credentials"
}
```

### Impact

Clients cannot differentiate between missing input data and invalid authentication credentials.

---

# Summary

| Bug ID  | Area                                  | Severity |
| ------- | ------------------------------------- | -------- |
| BUG-001 | Missing Edit functionality            | High     |
| BUG-002 | Validation message not clearing       | Medium   |
| BUG-003 | Duplicate task creation allowed       | Medium   |
| BUG-004 | Empty Email/Password validation issue | Medium   |
