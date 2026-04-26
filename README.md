# Task 9 - Team Member Modal Popup

This project is a responsive Team Page built with **HTML, CSS, and JavaScript**.  
It displays team member cards and opens a detailed modal popup when a member is selected.

## Objective

Enhance a Team Page with a professional modal popup system that shows full profile details dynamically.

## Features Implemented

### 1) Clickable Team Cards
- Each team member is rendered as a fully clickable card button.
- Cards include a clear **View Profile** callout.

### 2) Modal Popup with Full Profile Details
- Large profile image
- Full name
- Role/position
- Detailed bio/description
- Skills/expertise list
- Social media links (LinkedIn, GitHub, Twitter when available)
- Contact button

### 3) Dynamic Data Handling
- Team data is loaded from `members.json` using `fetch()`.
- Modal content is populated dynamically from the selected member.
- No hardcoded member profile in modal HTML.

### 4) JavaScript Modal Functionality
- Open modal on card click
- Close modal with:
  - Close button
  - Click on overlay (outside modal content)
  - `Esc` key

### 5) UI/UX Enhancements
- Smooth modal animation (fade/slide)
- Dark blurred background overlay
- Body scroll lock while modal is open
- Responsive layout for mobile/tablet/desktop

### 6) Advanced Enhancements Added
- Previous/Next buttons for profile navigation
- Focus trap inside modal for better keyboard accessibility
- Focus returns to clicked card after closing modal
- Fallback UI for missing skills/social links
- Loading state text while data is being fetched

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## Project Structure

```text
.
├── index.html      # Main page and modal markup
├── style.css       # Styling, responsive rules, modal animations
├── script.js       # Dynamic rendering + modal behavior
└── members.json    # Team member data source
```

## How to Run

1. Open the project folder in your editor.
2. Run with a local server (recommended), for example:
   - VS Code Live Server, or
   - Python HTTP server
3. If using Python, open terminal in project folder and run:

```bash
python -m http.server 8000
```

Or, if needed on your system:

```bash
py -m http.server 8000
```

4. Open your browser and visit:

```text
http://localhost:8000
```

5. Click `index.html` (if directory listing appears) or open it directly via:

```text
http://localhost:8000/index.html
```

> Note: Since the app uses `fetch("members.json")`, running from `file://` may fail in some browsers due to CORS/security restrictions.

## Validation Checklist

- [x] Cards are clickable
- [x] Modal shows complete profile details
- [x] Data is loaded dynamically from JSON
- [x] Open/close modal interactions work
- [x] Overlay, animation, responsive behavior, and scroll lock are implemented
- [x] Advanced improvements added (navigation and accessibility)

## Author

Internship Task Submission - Task 9
