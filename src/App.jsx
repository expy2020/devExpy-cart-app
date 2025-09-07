
import CartContainer from './CartContainer'
import Navbar from './Navbar'
import { useGlobalContext } from './Context'

function App() {
   const {loading} =  useGlobalContext()
    if(loading) {
      return(
        <div style={{marginTop: '6rem'}} className="loading"></div>
      )
    }
 
  return (
    <main>
      <Navbar />
      <CartContainer /> 
    </main>
  )
}

export default App



