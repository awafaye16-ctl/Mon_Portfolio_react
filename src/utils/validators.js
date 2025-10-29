// export const isValidUrl = (s) => {
//   try {
//     const url = new URL(s);
//     return ["http:", "https:"].includes(url.protocol);
//   } catch {
//     return false;
//   }
// };



// src/utils/validators.js

// Vérifie qu'un texte n'est pas vide
export const isNotEmpty = (value) => {
  return value && value.trim().length > 0;
};

// Vérifie qu'une URL est valide
export const isValidURL = (url) => {
  const regex = /^(https?:\/\/[^\s$.?#].[^\s]*)$/i;
  return regex.test(url);
};

// Vérifie qu'une adresse email est valide
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Exemple d’utilisation :
// if (!isValidEmail(form.email)) alert("Email invalide !");
