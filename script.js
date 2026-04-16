function maskEmail(email) {
    if (typeof email !== "string" || !email.includes("@")) {
      throw new Error("Invalid email format");
    }
  
    const atIndex = email.indexOf("@");
    const username = email.slice(0, atIndex);
    const domain = email.slice(atIndex);
  
    if (username.length <= 2) {
      return email;
    }
  
    const firstChar = username[0];
    const lastChar = username[username.length - 1];
    const stars = "*".repeat(username.length - 2);
  
    return `${firstChar}${stars}${lastChar}${domain}`;
  }