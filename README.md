# Inventory Manager

A server-rendered inventory app for a PC parts shop. You can manage categories (RAM, CPUs, GPUs and so on) and the products in each one, including SKU, price, stock and capacity. This project was part of my long journey with the odin project.
The focus of this project was to familiarise myself with Express and so It may lack in certain areas such us User Experience.

**Live demo:** https://inventory-manager-nour.netlify.app/

![Products page](public/app-screenshot-1.png)
![Products page](public/app-screenshot-2.png)
![Products page](public/app-screenshot-3.png)

## Features

- **Categories:** create, edit and delete categories, with a count of the products in each one.
- **Products:** create, edit and delete products, and assign each one to a category.
- **Validation:** form input is checked on the server with express-validator before anything reaches the database.
- **Security:** HTTP security headers via Helmet, and parameterised SQL queries to prevent SQL injection.
- **Responsive layout** for mobile and desktop.

## Tech stack

| Layer    | Tools                                                      |
| -------- | ---------------------------------------------------------- |
| Server   | Node.js, Express 5                                         |
| Views    | EJS templates, hand-written CSS                            |
| Database | PostgreSQL on [Neon](https://neon.tech), queried with `pg` |
| Hosting  | Netlify Functions, using `serverless-http`                 |

## How it's structured

```
├── app.js                  # Express app: middleware, views, routes, error handling
├── routers/                # URL routes for /categories and /products
├── controllers/            # Request handling and validation
├── database/
│   ├── pool.js             # Postgres connection pool
│   ├── queries.js          # All SQL in one place
│   └── populateDB.js       # Creates the tables and seeds categories
├── views/                  # EJS pages and shared partials (head, nav, footer)
├── public/                 # CSS and images
└── netlify/functions/      # Wraps the Express app as a Netlify Function
```

The app follows an MVC-style split: routers map URLs to controllers, controllers validate input and call the database, and views render the result.

## Deploying to Netlify

Netlify doesn't run a long-lived Express server, so the app runs as a **serverless function** instead. Getting it working taught me a few things about how bundling and serverless hosting differ from running Node locally:

- **Routing:** a redirect in `netlify.toml` sends every URL (`/*`) to the function, so Express handles routing exactly as it does locally.
- **Hidden dependencies:** Express loads EJS from a string (`app.set("view engine", "ejs")`), which the esbuild bundler can't see. EJS is listed in `external_node_modules` so it ships with the function.
- **Non-code files:** templates aren't `require`d, so the bundler leaves them out. They're added with `included_files = ["views/**"]`.
- **File paths:** bundling moves the code, which changes `__dirname`. Views are resolved with `process.cwd()` instead, which points at the project root both locally and on Netlify.
- **Static assets:** CSS and images in `public/` are served directly from Netlify's CDN rather than through the function.
- **Secrets:** the database connection string is stored as a Netlify environment variable and is never committed.

## What I'd improve next

- Show validation errors inline on the form instead of redirecting.
- Ask for confirmation before deleting, since deleting a category also removes its products.
- Highlight products that are low on stock.
- Add search and filtering on the products page.
- Improve accessibility by using semantic HTML.

## Author

Built by Nour as part of [The Odin Project](https://www.theodinproject.com/) full-stack JavaScript course.
