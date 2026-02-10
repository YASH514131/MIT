# User Registration Form - React

A comprehensive user registration form built with React and JavaScript validation.

## Features

✅ **Form Fields:**
- UserName (min 3 characters)
- Contact (10-digit phone number)
- Email (valid email format)
- Date of Birth (age must be ≥ 18)
- Qualification (dropdown: High School, Diploma, Bachelor, Master, PhD)
- Gender (dropdown: Male, Female, Other)
- City (min 2 characters)
- Password (min 8 chars, must include uppercase, lowercase, number, and special character)

✅ **Validation Features:**
- Real-time error clearing as user types
- Comprehensive field validation
- Error messages displayed below each field
- Form fields highlight in red when there's an error
- Age verification (must be 18+)
- Password strength requirement

✅ **User Experience:**
- Clean and modern UI with gradient background
- Responsive design (works on mobile and desktop)
- Submit button with hover effects
- Success alert on form submission
- Form resets after successful submission

## Installation

1. Navigate to the project directory:
```bash
cd "d:\Yash\reactjs\College_LCA\FORM"
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Validation Rules

| Field | Rules |
|-------|-------|
| UserName | Required, min 3 characters |
| Contact | Required, must be 10 digits |
| Email | Required, valid email format |
| Date of Birth | Required, user must be 18+ years old |
| Qualification | Required, must select from dropdown |
| Gender | Required, must select from dropdown |
| City | Required, min 2 characters |
| Password | Required, min 8 chars, uppercase, lowercase, number, special char |

## Project Structure

```
FORM/
├── FormComponent.js      # Main form component with validation
├── App.js               # Root component
├── index.js             # React entry point
├── index.html           # HTML template
├── styles.css           # Styling
├── package.json         # Dependencies
└── .gitignore          # Git ignore rules
```

## Technologies Used

- React 18.2.0
- JavaScript ES6+
- CSS3
- HTML5

## License

Open source project for educational purposes.
