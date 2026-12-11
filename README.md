 FitStore – Fitness Equipment Store

 About the Project

FitStore is a MERN stack web application developed as part of the Data Representation Project 2026 at ATU Galway.

The application provides an online fitness equipment catalogue where users can browse products, add new items and delete existing products. Product information is stored in a MongoDB database.

 Technologies Used

- **MongoDB Atlas** – Database storage
- **Express.js** – Backend framework
- **React.js** – Frontend development
- **Node.js** – Server environment
- **Vite** – Frontend development tool
- **Mongoose** – Database modelling
- **Axios** – HTTP requests
- **CSS** – Website styling

 Main Features

- Homepage introducing FitStore.
- Navigation between website pages.
- Browse available fitness products.
- Add new products to the catalogue.
- Delete existing products.
- Store and retrieve product information using MongoDB.
- Product images and descriptions.

 Project Structure

```text
Fitstore/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── contentHome.jsx
│       │   ├── createProduct.jsx
│       │   ├── footerFitStore.jsx
│       │   ├── headerFitStore.jsx
│       │   ├── productsFitStore.jsx
│       │   └── readProducts.jsx
│       ├── AppFitStore.css
│       ├── AppFitStore.jsx
│       └── main.jsx
│
├── Server/
│   └── server.cjs
│
└── .gitignore
```

 Installation and Setup

 1. Clone the Repository

```bash
git clone https://github.com/KauanRibeiroAzevedo/FitStore.git
```

 2. Start the Backend

Open a terminal in the Server folder:

```bash
npm install
node server.cjs
```

The backend runs on:

`http://localhost:4000`

 3. Start the Frontend

Open another terminal in the client folder:

```bash
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

 Database

FitStore uses MongoDB Atlas to store product information. The backend connects to the database through Mongoose.

A valid MongoDB connection string must be configured before running the server.

 Author

Developed as part of the Data Representation Project 2026 at Atlantic Technological University (ATU), Galway.

Kauan Ribeiro G00431569
