
import React, { useEffect } from "react";
import "./App.css";
import "./index.css";

import Navbar from "./Components/Navbar";
import Platforms from "./Components/Platforms";
import Content from "./Components/content";
import Cursor from "./Components/cursor";
import About from "./Components/About/About";
import Projects from "./Components/Project";
import LetsTalk from "./Components/letstalk";
import Services from "./Components/Services";

import {
  HashRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation
} from "react-router-dom";

import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";

import { WebModeProvider } from "./Components/WebModeContext";


function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const isHomePage = location.pathname === "/Purvish_Portfolio";

  // Scroll to the top whenever the page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    });
  }, [location.pathname]);

  // Smooth, subtle page transitions
  const pageVariants = {
    initial: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 14
    },

    animate: {
      opacity: 1,
      y: 0
    },

    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -8
    }
  };

  const pageTransition = {
    duration: shouldReduceMotion ? 0.12 : 0.35,
    ease: [0.22, 1, 0.36, 1]
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
        className={`w-full min-h-screen ${
          isHomePage ? "" : "pt-24 lg:pt-24"
        }`}
      >
        
        <Routes location={location}>
          {/* Default route: Home page */}
          <Route
            path="/"
            element={<Navigate to="/Purvish_Portfolio" replace />}
          />
          {/* Home page */}
          <Route
            path="/Purvish_Portfolio"
            element={<Content />}
          />
          <Route
            path="/Purvish_Portfolio/Services"
            element={<Services />}
          />
          <Route
            path="/Purvish_Portfolio/about"
            element={<About />}
          />
          <Route
            path="/Purvish_Portfolio/projects"
            element={<Projects />}
          />
          <Route
            path="/Purvish_Portfolio/LetsTalk"
            element={<LetsTalk />}
          />
          <Route
            path="*"
            element={<Navigate to="/Purvish_Portfolio" replace />}
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}


function App() {
  return (
    <WebModeProvider>
      <Router>
        {/* Persistent website elements */}
        <Navbar />
        <Platforms />
        <Cursor />

        {/* Animated page content */}
        <AnimatedRoutes />
      </Router>
    </WebModeProvider>
  );
}

export default App;
