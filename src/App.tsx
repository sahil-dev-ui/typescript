import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from "./components/User";
import CreateUser from "./components/CreateUser";
// import ReactQuery from "./components/ReactQuery";
// import Tanstack from "./components/Tanstack";
// import Query from "./components/reactQuery/Query";
// import UserDate from "./components/reactQuery/UserData";
// import NullishOperators from "./components/NullishOperators";
// import PickOmit from "./components/PickOmit";
// import ReactType from "./components/ReactType";
// import SpecialType from "./components/SpecialType";
// import TypeGuards from "./components/TypeGuards";
// import TypescriptDatatype from "./components/TypescriptDatatype";
// import UnionIntersection from "./components/UnionIntersection";
// import ReactTypeInline from "./ReactType";
const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <div>Hello React</div>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<User />} />
            <Route path="/Create" element={<CreateUser />} />
          </Routes>
        </BrowserRouter>

        {/* <Tanstack /> */}
        {/* <ReactQuery /> */}
        {/* <TypeGuards />
      <PickOmit />
      <UnionIntersection />
      <NullishOperators />
       <SpecialType /> */}
        {/* <ReactType name={"sahil"} age={20} /> */}
        {/* <ReactTypeInline name={"sahil"} age={21} /> */}
        {/* <TypescriptDatatype /> */}
      </QueryClientProvider>
    </>
  );
}

export default App;
