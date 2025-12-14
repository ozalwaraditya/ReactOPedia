import MainLayout from "./Layouts/MainLayout";
import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Home */}
      <MainLayout />
      <main className="container flex-grow-1 d-flex flex-column">
        {/* CONTENT */}
        <AppRouter />
      </main>
      <footer
        className="mt-auto py-3 border-top text-center text-muted"
        style={{ width: "100%" }}
      >
        <p className="mb-0">
          © 2025 React Router Demo. Built by Aditya Ozalwar.
        </p>
      </footer>
    </div>
  );
}

export default App;
