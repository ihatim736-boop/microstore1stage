import { Outlet } from 'react-router-dom';
import NavItems from './components/NavItems';
import Footer from './components/Footer';





function App() {
  return (
  <>

       <NavItems/>
    
  
      <Outlet/><br></br><br></br>

    <Footer/>
    </>
  );
}

export default App