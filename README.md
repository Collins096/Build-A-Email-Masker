# 📧 Email Masking Function (JavaScript)

## 📌 Description

This project contains a simple JavaScript function that masks the username part of an email address while keeping the domain intact.

It replaces all characters between the first and last character of the username with asterisks (`*`) to protect sensitive information.

---

## 🚀 Features

* Masks email usernames for privacy
* Preserves domain name
* Handles multiple test cases
* Simple and beginner-friendly logic

---

## 🛠️ Technologies Used

* JavaScript (ES6)

---

## 📂 Project Structure

```
email-mask/
│── index.js
│── README.md
```

---

## 💡 How It Works

1. Finds the position of `@` in the email
2. Splits the email into:

   * Username
   * Domain
3. Keeps:

   * First character of username
   * Last character of username
4. Replaces the middle characters with `*`
5. Rejoins everything into a masked email

---

## 🧠 Code

```javascript
function maskEmail(email) {
  const atIndex = email.indexOf("@");

  const username = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  if (username.length <= 2) {
    return email;
  }

  const firstChar = username[0];
  const lastChar = username[username.length - 1];
  const stars = "*".repeat(username.length - 2);

  return firstChar + stars + lastChar + domain;
}

// Test cases
console.log(maskEmail("apple.pie@example.com"));
console.log(maskEmail("freecodecamp@example.com"));
console.log(maskEmail("info@test.dev"));
console.log(maskEmail("user@domain.org"));
```

---

## 📊 Example Outputs

| Input                                                       | Output                                           |
| ----------------------------------------------------------- | ------------------------------------------------ |
| [apple.pie@example.com](mailto:apple.pie@example.com)       | a*******[e@example.com](mailto:e@example.com)    |
| [freecodecamp@example.com](mailto:freecodecamp@example.com) | f**********[p@example.com](mailto:p@example.com) |
| [info@test.dev](mailto:info@test.dev)                       | i**[o@test.dev](mailto:o@test.dev)               |
| [user@domain.org](mailto:user@domain.org)                   | u**[r@domain.org](mailto:r@domain.org)           |

---

## ⚠️ Limitations

* Does not validate email format
* Assumes a valid email string is provided
* Minimal edge-case handling

---

## 📈 Future Improvements

* Add email validation
* Handle invalid inputs
* Convert into a web app (UI)
* Add unit tests

---

## 👨‍💻 Author

Collins Mwangi

---

## 📜 License

This project is open-source and free to use.
