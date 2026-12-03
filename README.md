# GrocerWees

Our team created an app that allows users to shop together using a live shopping cart feature. We allow users to be invited to another user's shopping cart, and be able to add or remove items. We have included a live, updating list of groceries that you can search for. After searching, you are given the option of adding a certain item to your cart, in which whomever you share that cart with, can see updated live. We implemented this through a Kroger API we found that includes discounts and item availability. We have a register and login page to ensure the users items remain saved and secure in our databases. We use bcrypt.hash to hash users passwords to keep them secure in our database. Once a user is done with their shopping cart, they would like to actually purchase those items. We have given them an option to export that shopping cart to the Kroger app. If certain items are not available, it will give them suggestions based on similar items and only takes a click to add.

## Contributors

* Callum McCarthy: Created log in, register, session management, and project report.
* Daniel Morgenthaler: Project initialization, list behavior, and deployment.
* David Chang: Settings and password hashing.
* Daniel Rocabado: Kroger API including importing and exporting.
* Ethan Tran: Database schema, testing, and invite links.
* Christian Greer: All the fancy styling and responsive design.

## Tech Stack

* SvelteKit
* Bootstrap + TailwindCSS
* PostgreSQL
* Docker
* Render

## Prerequisites

Make sure you fill out `.env` and `.env.test` from `.env.template`. They must be in the `ProjectSourceCode` directory.

Requires Docker and ideally NodeJS if you want to install packages easily.

## Running

Run `docker compose up` in `ProjectSourceCode` which installs the packages and starts the development server.

## Tests

Run

```sh
docker compose -p grocerwees-tests -f docker-compose.test.yaml run --rm --no-deps tests npm ci
docker compose -p grocerwees-test -f docker-compose.test.yaml up --abort-on-container-exit --exit-code-from tests
```

## Live Deployment

[https://csci3308-project-sxae.onrender.com/](https://csci3308-project-sxae.onrender.com/)
