import {
  createBrowserRouter,
  Route,
  RouterProvider,
  Routes,
} from "react-router";
import styled from "styled-components";
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import Home from "./components/Home.tsx";
import Education from "./components/Education.tsx";
import Experience from "./components/Experience.tsx";
import Skills from "./components/Skills.tsx";
import Projects from "./components/Projects.tsx";
import Credits from "./components/Credits.tsx";

const StyledDiv = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  margin: auto;
  color: #adb6c4;
  min-height: 100vh;
`;
const router = createBrowserRouter([{ path: "*", element: <Root /> }]);

function Root() {
  return (
    <StyledDiv>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/credits" element={<Credits />} />
      </Routes>
      <Footer />
    </StyledDiv>
  );
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
