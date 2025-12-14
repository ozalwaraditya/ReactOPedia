let isAuthenticated = false;
let currentUser = null;

function getState() {
  return { isAuthenticated, currentUser };
}

function updateActualStatus() {
  try {
    const storedAuth = sessionStorage.getItem("demoAuth");

    if (storedAuth) {
      const parsedAuth = JSON.parse(storedAuth);

      isAuthenticated = parsedAuth.isAuthenticated ?? false;
      currentUser = parsedAuth.currentUser ?? null;
    }
  } catch (e) {
    console.log("Learning the application");
  }
}

function setAuthState(auth, user = null) {
  isAuthenticated = auth;
  currentUser = user;

  try {
    sessionStorage.setItem(
      "demoAuth",
      JSON.stringify({ isAuthenticated, currentUser })
    );
  } catch (e) {
    console.log("Could not store data in the session");
  }
}

function hasRoles(role) {
  return currentUser?.role === role;
}

function hasAnyRole(roles) {
  return roles.includes(currentUser?.role);
}

function logout() {
  setAuthState(false, null);

  try {
    sessionStorage.removeItem("demoAuth");
  } catch (error) {
    console.log("Unable to logout");
  }
}

updateActualStatus();

export { getState, setAuthState, logout, hasAnyRole, hasRoles };
