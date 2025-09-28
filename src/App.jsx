import reactLogo from './assets/react.svg'
import Car from './components/Car';
import Header from './components/Header';
import { useCarrito } from './hooks/useCarrito';

function App() {

  const {data,carrito,addToCart,removeCart,decreaseCar,increaseCar,vaciarCarrito,isEmpty,total } = useCarrito();

  return (
    <>
      <Header carrito={carrito} removeCart={removeCart} decreaseCar={decreaseCar} increaseCar={increaseCar} vaciarCarrito={vaciarCarrito} isEmpty={isEmpty} total={total} />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">

          {data.map(auto => (
            <Car key={auto.id} auto={auto} addToCart={addToCart} />
          ))}

        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">AutoShop - Todos los derechos Reservados</p>
        </div>
      </footer>
    </>
  )
}

export default App
