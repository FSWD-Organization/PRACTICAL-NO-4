# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


<!-- ##################################### -->


STEP 3: RUN THE APP
Bash

npm run dev
Open your browser and go to: http://localhost:5173

✅ HOW IT WORKS
State Management (useState)
JavaScript

const [email, setEmail] = useState('')  // Stores email value
const [password, setPassword] = useState('')  // Stores password value
Controlled Inputs
JavaScript

value={email}  // Input shows what's in state
onChange={(e) => setEmail(e.target.value)}  // Updates state when typing
Validation Logic
Email: Checks if not empty
Password: Checks if at least 6 characters
Shows error messages below inputs
Form Submission
JavaScript

const handleSubmit = (e) => {
  e.preventDefault()  // Don't reload page
  // Validate...
  if (isValid) {
    alert('Login Successful!')
  }
}
🧪 TEST IT
Click Login without filling → See error messages
Enter email only → Password error shows
Enter password < 6 chars → Password error shows
Fill both correctly → Alert "Login Successful!"
🌐 PUSH TO GITHUB
Bash

git init
git add .
git commit -m "Simple login form with React"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/login-app.git
git push -u origin main