import Header from "./components/layout/Header";
import AppRouter from "./router";
import './index.css'

export default function App() {
  return (
    <>
    <div className="app">
      <Header />
      <main className="page-content">
        <AppRouter />
      </main>
      </div>
    </>

  );
}