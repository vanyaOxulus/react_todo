import axios from "axios";

axios.defaults.baseURL = "http://localhost:3030/";

export const getContactsList = async () => {
  const contacts = await axios.get("contacts");
  return contacts.data;
}

export const getAllUsers = async () => {
  const users = await axios.get("auth");
  return users.data;
}

export const getAllTodos = async () => {
  const users = await axios.get("todos");
  return users.data;
}