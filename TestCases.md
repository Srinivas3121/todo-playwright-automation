# Test Cases - Todo Application

## Functional Test Cases

| TC ID | Test Scenario | Preconditions | Test Type | Test Steps | Expected Result | Status |
|------|---------------|---------------|-----------|------------|-----------------|--------|
| TC_001 | Verify user can login with valid credentials | Registered user | Functional | Enter valid email and password. Click Sign In. | User should be logged in successfully. | Automated (UI/API) |
| TC_002 | Verify user can logout successfully | User is logged in | Functional | Click Logout. | User should be logged out successfully. | Automated (UI) |
| TC_003 | Verify user can add a new task | User is logged in | Functional | Enter title and description. Click Add Task. | Task should be added successfully. | Automated (UI/API) |
| TC_004 | Verify user can mark a task as completed | Task exists | Functional | Click task checkbox. | Task should be marked as completed. | Automated (UI/API) |
| TC_005 | Verify user can delete a task | Task exists | Functional | Click Delete. | Task should be removed successfully. | Automated (UI/API) |
| TC_006 | Verify Get All Tasks API | Valid token | Functional | Send GET /tasks request. | All tasks should be returned. | Automated (API) |
| TC_007 | Verify Create Task API | Valid token | Functional | Send POST /tasks request. | Task should be created successfully. | Automated (API) |
| TC_008 | Verify Update Task API | Existing task | Functional | Send PUT /tasks/{id}. | Task should be updated successfully. | Automated (API) |
| TC_009 | Verify Delete Task API | Existing task | Functional | Send DELETE /tasks/{id}. | Task should be deleted successfully. | Automated (API) |
| TC_010 | Verify task persists after page refresh | User is logged in | Functional | Create task. Refresh page. | Task should still be displayed. | Manual |

---

# Negative Test Cases

| TC ID | Test Scenario | Preconditions | Test Type | Test Steps | Expected Result | Status |
|------|---------------|---------------|-----------|------------|-----------------|--------|
| TC_011 | Login with invalid password | Registered user | Negative | Enter incorrect password. | Login should fail. | Automated (API) |
| TC_012 | Login with invalid email | None | Negative | Enter invalid email. | Login should fail. | Manual |
| TC_013 | Login with empty email | None | Negative | Leave email blank. | Login should fail. | Automated (API) |
| TC_014 | Login with empty password | None | Negative | Leave password blank. | Login should fail. | Automated (API) |
| TC_015 | Login with empty email and password | None | Negative | Leave both fields blank. | Login should fail. | Manual |
| TC_016 | Add task without title | User is logged in | Negative | Leave title empty. Click Add Task. | Task should not be created. | Manual |
| TC_017 | Add task with only spaces in title | User is logged in | Negative | Enter only spaces. | Validation should be shown. | Manual |
| TC_018 | Delete non-existing task | Valid token | Negative | Delete invalid task ID. | API should return appropriate error. | Manual |
| TC_019 | Update non-existing task | Valid token | Negative | Update invalid task ID. | API should return appropriate error. | Manual |
| TC_020 | Access Tasks API without token | None | Security | Send GET /tasks without Authorization header. | API should return 401 Unauthorized. | Automated (API) |
| TC_021 | Access Tasks API with invalid token | None | Security | Send invalid Bearer token. | API should return 401 Unauthorized. | Manual |
| TC_022 | Create task with missing required fields | Valid token | Negative | Omit title in request body. | API should return validation error. | Manual |

---

# Edge Test Cases

| TC ID | Test Scenario | Preconditions | Test Type | Test Steps | Expected Result | Status |
|------|---------------|---------------|-----------|------------|-----------------|--------|
| TC_023 | Add task with very long title | User is logged in | Edge | Enter 255+ character title. | Application should handle gracefully. | Manual |
| TC_024 | Add task with very long description | User is logged in | Edge | Enter very long description. | Application should handle gracefully. | Manual |
| TC_025 | Add duplicate tasks | User is logged in | Edge | Create two tasks with same title. | Application should behave as per business rules. | Manual |
| TC_026 | Add task with special characters | User is logged in | Edge | Enter @#$%^&* in title. | Task should be handled correctly. | Manual |
| TC_027 | Add task with Unicode/Emoji characters | User is logged in | Edge | Enter emojis or Unicode text. | Task should be displayed correctly. | Manual |
| TC_028 | Add task with leading/trailing spaces | User is logged in | Edge | Enter spaces before/after title. | Spaces should be trimmed or handled correctly. | Manual |
| TC_029 | Rapidly create multiple tasks | User is logged in | Edge | Click Add Task repeatedly. | No duplicate or unexpected behavior should occur. | Manual |
| TC_030 | Delete completed task | Completed task exists | Edge | Delete completed task. | Task should be removed successfully. | Manual |

---

# Test Summary

| Category | Count |
|----------|------:|
| Functional | 10 |
| Negative | 12 |
| Edge | 8 |
| **Total Test Cases** | **30** |

---

## Automation Coverage

### UI Automation
- Login
- Logout
- Add Task
- Mark Task as Done
- Delete Task

### API Automation
- Login (Positive)
- Login (Negative)
- Get Tasks
- Create Task
- Update Task
- Delete Task
- Unauthorized Access