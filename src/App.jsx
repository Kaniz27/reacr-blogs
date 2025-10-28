
import './App.css'
import Footer from './Components/Shared/Footer'
import Header from './Components/Shared/Header'
import TopHeader from './Components/Shared/TopHeader'
import Home from './Page/Home/Home'

function App() {
 

  return (
    <>
    <TopHeader></TopHeader>
     <Header></Header>
      <div className='bg-[#f5f5fa]'>
        <Home></Home>
      <Footer></Footer>
      
      </div>
       
    </>
  )
}

export default App
