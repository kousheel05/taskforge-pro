import {
  createContext,
  useContext,
  useState
} from "react";


const AuthContext =
  createContext();


export const AuthProvider = ({
  children
}) => {

  // SAFE USER PARSE
  const storedUser =
    localStorage.getItem("user");

  const parsedUser =
    storedUser &&
    storedUser !== "undefined"
      ? JSON.parse(storedUser)
      : null;


  const [user, setUser] =
    useState(parsedUser);


  const login = (
    userData,
    token
  ) => {

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    localStorage.setItem(
      "token",
      token
    );

    setUser(userData);
  };


  const logout = () => {

    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "token"
    );

    setUser(null);
  };


  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout
      }}
    >

      {children}

    </AuthContext.Provider>
  );
};


export const useAuth = () =>
  useContext(AuthContext);