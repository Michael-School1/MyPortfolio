import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";

// The other pages are loaded only when they are opened (code splitting),
// so the first page of the site downloads much less JavaScript.
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Education = lazy(() => import("./pages/Education"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Signin = lazy(() => import("./pages/Signin"));
const Signup = lazy(() => import("./pages/Signup"));

function PageLoading() {
    return (
        <main className="flex min-h-screen items-start justify-center bg-slate-950 pt-32">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
                Loading...
            </p>
        </main>
    );
}

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Suspense fallback={<PageLoading />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/signin" element={<Signin />} />
                    <Route path="/signup" element={<Signup />} />
                </Routes>
            </Suspense>

        </BrowserRouter>
    );
}

export default App;
