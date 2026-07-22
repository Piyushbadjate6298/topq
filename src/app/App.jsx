import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AppRouter from "./router";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <AppRouter />
      </main>
      <Footer />
    </div>
  );
}
