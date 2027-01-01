# LIBRARY_MANAGEMENT-SYSTEM
# Library Management System API

A REST API for managing library books and members, built with Node.js, Express, MongoDB Atlas and Mongoose.

## Installation

1. Download or clone this repository.
2. Open the project folder and run `npm install`.
3. Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Start the server with `npm run dev`.

## Endpoints

| Method | URL | Action |
|---|---|---|
| POST | /api/books | Add a book |
| GET | /api/books | View all books |
| GET | /api/books/:id | View one book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |
| POST | /api/members | Add a member |
| GET | /api/members | View all members |
| GET | /api/members/:id | View one member |
| PUT | /api/members/:id | Update a member |
| DELETE | /api/members/:id | Delete a member |

## Example requests

Add a book:

```json
{ "title": "Things Fall Apart", "author": "Chinua Achebe", "ISBN": "9780385474542", "publishedYear": 1958 }
```

Add a member:

```json
{ "name": "Abebe Kebede", "email": "abebe@example.com", "phone": "0911234567" }
```

## Error codes

- 400: invalid input, duplicate ISBN or duplicate email
- 404: record or route not found
- 500: unexpected server error

## Screenshots
<img width="1905" height="450" alt="image" src="https://github.com/user-attachments/assets/3a012d3b-60fd-411b-b47e-7973b05c91a6" />
<img width="1905" height="680" alt="image" src="https://github.com/user-attachments/assets/c1df9bcb-6487-45b2-b417-e73e67599f84" />
CHECK SCREEN SHOTS SECTION I UPLOAD THA IMAGES IN IT.


### Books
![Add book](screenshots/add-book.png)
![View books](screenshots/view-books.png)
![View one book](screenshots/view-one-book.png)
![Update book](screenshots/update-book.png)
![Delete book](screenshots/delete-book.png)

### Members
![Add member](screenshots/add-member.png)
![View members](screenshots/view-members.png)
![View one member](screenshots/view-one-member.png)
![Update member](screenshots/update-member.png)
![Delete member](screenshots/delete-member.png)

### Error handling
![Duplicate ISBN](screenshots/duplicate-isbn.png)
![Duplicate email](screenshots/duplicate-email.png)
