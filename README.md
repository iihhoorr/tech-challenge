# FE Tech Challenge

Dear Candidate,

Thank you for your interest.\
Below you'll find the details of our Frontend technical challenge.
Please don't hesitate to reach out if you have any questions.

---

## API

This app fetches data from the public **Rick & Morty API** — no local backend is needed.

Documentation of API: https://rickandmortyapi.com/documentation

The following endpoints are used:

- `https://rickandmortyapi.com/api/character`

---

## Frontend

The frontend is a **React + Vite** application using **Redux Toolkit** for state management.\
Currently, there is only one implemented feature: a list of characters
(see branch `develop`).

---

## Prerequisites

- **Node:** `>=18`
- **npm:** `>=9`

---

## Installation and Startup

```bash
npm install
npm run dev
```

To check the app, open your browser and navigate to:\
`http://localhost:5173`

---

## The Challenge

### Implementation: Rick & Morty Characters List

Below is the user story ticket that was started — but **not**
completed — by our working student.

---

#### User Story

**As a** user,\
**I want** to see a list of Rick & Morty characters\
**Because** I want to browse characters and view their details.

---

#### Acceptance Criteria

- The web app should run without issues.
- The web app should build without issues.
- ~~All characters returned from the API should be displayed.~~ ✅
- ~~The following data should be shown for each character:~~ ✅

| [character image]  |                     |
| ------------------ | ------------------- |
| [name]             |                     |
| [status] — [species] |                   |
| Origin             | [location name]     |
| Location           | [location name]     |
| First seen in      | [episode name]      |
| [View Details button] |                  |

When clicking **"View Details"**, the user should see:

| Character Info      |                     |
| ------------------- | ------------------- |
| Status              | [status]            |
| Species             | [species]           |
| Type                | [type]              |
| Gender              | [gender]            |
| Origin              | [location name]     |
| Last known location | [location name]     |
| Episodes            | [list of episodes]  |

---

#### Technical Details

You can find all the dynamic information needed to display in the
following endpoints:

- `https://rickandmortyapi.com/api/character`
- `https://rickandmortyapi.com/api/character/:id`

The design and layout of the `CharacterDetail` component are up to you.

---

#### Current Status

Our working student has already started the task and left some notes:

- Set up Vite + React project with Redux Toolkit -- ✅ Completed
- Create `characters` page -- ✅ Completed
- Render all characters in a list (ready for code review)
- Create `CharacterDetail` component and add unit test coverage

---

#### Your Tasks

The working student left the ticket unfinished before going on
vacation.\
Your task is to pick it up and complete the implementation.

1.  **Review the `characters` page.**
    The implementation is on the `develop` branch.
    - Perform a code review and leave comments/suggestions (no need to
      modify or merge the code).

2.  **Implement the `CharacterDetail` component.**
    - Create a new branch from `develop`.
    - Implement the `CharacterDetail` component according to the ticket.
    - Add unit tests (optional but encouraged).

---

**GOOD LUCK!**
