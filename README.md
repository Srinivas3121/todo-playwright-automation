# Todo Application Automation Framework

## Project Overview

This project automates the testing of a Todo Application using **Playwright with TypeScript**.

The framework includes both **UI and API automation** following the **Page Object Model (POM)** design pattern with reusable utility classes.

The automation framework validates:

* Application functionality
* User interactions
* API behavior
* Authentication scenarios
* Negative and edge cases

---

# Tech Stack

* Playwright
* TypeScript
* Node.js
* Playwright Test Runner
* Git & GitHub

---

# Framework Structure

```
playwright-ui
│
├── pages
│   ├── LoginPage.ts
│   └── TodoPage.ts
│
├── tests
│   ├── api
│   │   ├── LoginAPI.spec.ts
│   │   └── TodoAPI.spec.ts
│   │
│   ├── Login.spec.ts
│   └── Todo.spec.ts
│
├── test-data
│   └── testData.ts
│
├── utils
│   ├── ApiHelper.ts
│   ├── BasePage.ts
│   └── TestDataGenerator.ts
│
├── docs
│   ├── BugReport.md
│   └── TestCases.md
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

# Features Implemented

## UI Automation

Implemented UI automation for:

* User Login
* User Logout
* Add Todo Task
* View Todo List
* Mark Task as Completed
* Delete Task
* UI Validation Scenarios

---

## API Automation

### Login APIs

Covered scenarios:

* Successful Login
* Invalid Password
* Invalid Credentials
* Empty Email Validation
* Empty Password Validation
* Unauthorized Access Validation

---

### Todo APIs

Covered scenarios:

* Get All Tasks
* Create Task
* Update Task
* Delete Task
* Unauthorized API Access
* API Response Validation

---

# Framework Features

* Page Object Model (POM)
* Base Page Implementation
* Reusable API Helper
* Dynamic Test Data Generation
* Centralized Test Data Management
* API Authentication Handling
* HTML Reports
* Screenshots on Failure
* Video Recording on Failure
* Trace Collection on Failure

---

# Test Case Documentation

Detailed test scenarios are maintained in:

```
docs/TestCases.md
```

The test suite contains **30 test cases** covering functional, negative, edge, and security scenarios.

---

# Test Coverage Summary

| Category                      |  Count |
| ----------------------------- | -----: |
| Functional Test Cases         |     10 |
| Negative Test Cases           |     12 |
| Edge Test Cases               |      8 |
| **Total Test Cases Designed** | **30** |

---

# Functional Test Coverage

Covered scenarios:

* Login with valid credentials
* Logout functionality
* Create Todo task
* Mark task as completed
* Delete task
* Get Tasks API
* Create Task API
* Update Task API
* Delete Task API
* Task persistence validation

---

# Negative Test Coverage

Covered scenarios:

* Invalid login password
* Invalid email
* Empty email validation
* Empty password validation
* Empty email and password validation
* Create task without title
* Spaces-only task title
* Delete non-existing task
* Update non-existing task
* API access without token
* Invalid authentication token
* Missing required API fields

---

# Edge Test Coverage

Covered scenarios:

* Very long task title
* Very long task description
* Duplicate task creation
* Special characters in task title
* Unicode and emoji support
* Leading/trailing spaces handling
* Rapid multiple task creation
* Delete completed task

---

# Automation Coverage

## UI Automation

Automated scenarios:

* Login
* Logout
* Add Task
* Mark Task as Completed
* Delete Task

## API Automation

Automated scenarios:

* Login API Positive Testing
* Login API Negative Testing
* Get Tasks API
* Create Task API
* Update Task API
* Delete Task API
* Unauthorized Access Validation

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Srinivas3121/todo-playwright-automation.git
```

## Navigate to Project

```bash
cd todo-playwright-automation
```

## Install Dependencies

```bash
npm install
```

## Install Playwright Browsers

```bash
npx playwright install
```

---

# Running Tests

## Run All Tests

```bash
npx playwright test
```

---

## Run UI Tests

```bash
npx playwright test tests/Login.spec.ts tests/Todo.spec.ts
```

---

## Run API Tests

```bash
npx playwright test tests/api
```

---

## Run Tests in Headed Mode

```bash
npx playwright test --headed
```

---

# Reports

Generate Playwright HTML Report:

```bash
npx playwright show-report
```

The framework also captures:

* Screenshots on test failure
* Videos on test failure
* Trace files for debugging

---

# Test Execution Summary

| Test Type                 |  Count |
| ------------------------- | -----: |
| UI Automated Tests        |      4 |
| Login API Tests           |      4 |
| Todo API Tests            |      5 |
| **Total Automated Tests** | **13** |

---

# Defects Identified

During testing, the following defects were identified:

| Bug ID  | Description                                                        | Severity |
| ------- | ------------------------------------------------------------------ | -------- |
| BUG-001 | Missing Edit Todo functionality                                    | High     |
| BUG-002 | Validation message does not clear after valid input                | Medium   |
| BUG-003 | Duplicate Todo creation allowed                                    | Medium   |
| BUG-004 | Empty email/password login returns 401 instead of validation error | Medium   |

Detailed bug documentation:

```
docs/BugReport.md
```

---

# Testing Approach

The project follows:

* Functional Testing
* UI Automation Testing
* API Testing
* Negative Testing
* Edge Case Testing

---

# Author

**Srinivas SG**

```
```
