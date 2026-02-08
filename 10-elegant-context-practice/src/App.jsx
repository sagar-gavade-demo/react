
import Header from './components/Header.jsx';
import Shop from './components/Shop.jsx';
import CartElement from '../store/CartContext.jsx';

function App() {
  return (
    <CartElement>
      <Header/>
      <Shop />
    </CartElement>
  );
}

export default App;
