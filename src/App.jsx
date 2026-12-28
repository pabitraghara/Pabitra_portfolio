import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import PageLayout from "./layout/PageLayout";
import ScrollManager from "./layout/ScrollManager";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import ExplorePages from "./pages/ExplorePages";
import Job from "./pages/Job";
import Myapproach from "./pages/Myapproach";
import Resume from "./pages/Resume";
import { getPage } from "./data/pagesData";
import usePageMeta from "./hooks/usePageMeta";

const HomePage = () => {
  usePageMeta();
  return (
    <main>
      <Home />
      <ExplorePages />
      <Myapproach />
      <Resume />
      <Job />
    </main>
  );
};

// Each dedicated page renders its existing section component.
const pageRoutes = [
  { path: "/about", Section: About },
  { path: "/experience", Section: Experience },
  { path: "/projects", Section: Projects },
  { path: "/skills", Section: Skills },
];

const App = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {pageRoutes.map(({ path, Section }) => (
          <Route
            key={path}
            path={path}
            element={
              <PageLayout page={getPage(path)}>
                <Section />
              </PageLayout>
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
