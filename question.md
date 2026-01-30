# ⚡ THE 45-MINUTE BACKEND SPRINT.md

## 🏁 Goal
Build a **Pro Gamer Gear Shop** API from scratch using Express and Mongoose.

## 🛠 PHASE 1: Setup & Connection (10 Mins)
- [ ] Initialize project: `npm init -y`
- [ ] Install dependencies: `npm i express mongoose`
- [ ] Create `app.js` and set up a basic **Express** server on port `5000`.
- [ ] Connect to MongoDB using [Mongoose.connect](https://mongoosejs.com).
- [ ] Define **Product Schema**:
    - `name`: String
    - `price`: Number
    - `category`: String
    - `inStock`: Boolean

## 🛣 PHASE 2: CRUD Routes (20 Mins)
- [ ] **POST** `/products`: Create a new product (Check with **Postman**).
- [ ] **GET** `/products`: Fetch all products.
- [ ] **GET** `/products/query`: Use `req.query` to filter by category (e.g., `/products/query?cat=keyboard`).
- [ ] **PATCH** `/products/:id`: Update price using `req.params`.
- [ ] **DELETE** `/products/:id`: Delete a product by ID.

## 🛡 PHASE 3: Middleware & Tools (15 Mins)
- [ ] **Custom Middleware**: Log the request method and URL to the console using `app.use()`.
- [ ] **Validation**: If `req.body.price` is missing in POST, send a `400` status code.
- [ ] **Compass Check**: Open [MongoDB Compass](https://www.mongodb.com) and verify your collection is growing.

---