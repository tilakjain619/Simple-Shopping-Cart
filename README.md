# Simple Ecommerce Cart

A shopping cart app built with React and Node.js, where users can browse products, manage their cart (with localStorage), and enjoy a smooth, animated checkout experience.

## Setup & Run Locally

### Prerequisites
- Node.js
- npm

### Installation Steps

1. **Clone the repository:**
    ```bash
    git clone https://github.com/tilakjain619/Simple-Shopping-Cart.git
    cd Simple-Shopping-Cart
    ```

2. **Set up the backend server:**
    ```bash
    cd server
    npm install
    npm start
    ```
    The backend server will run on `http://localhost:3000`

3. **Set up the frontend client (in a new terminal):**
    ```bash
    cd client
    npm install
    npm run dev
    ```
    The frontend application will run on `http://localhost:5173`

4. **Access the application:**
    Open your browser and navigate to `http://localhost:5173`

## Running Test Cases

### Tests
```bash
cd server
npm test
```

**Note:** The project uses Jest for backend testing.

## Assumptions & Design Choices

### Why I Built it this Way
- I kept the frontend and backend separate. React handles the UI, while Express powers the API. It’s cleaner and easier to scale.

- For cart state, I went with React Context instead of Redux. It’s lightweight and does the job without extra boilerplate.

- The UI is built with modular components, so adding features or tweaking layouts is easy.

### How Data flows

- Product data lives in a simple JSON file (products.json)

- Cart items persist across sessions using localStorage, so users don’t lose their selections.

- All cart logic runs client-side, with instant updates when items are added or removed.

### UX Related

- The layout is mobile-first, built with CSS Grid for responsive behavior.

- I added a success popup with smooth animation to make checkout feel more rewarding.

- Cart totals and quantities update in real time, no page reload required.