import { useEffect, useState, useMemo } from 'react'
import { db } from '../data/db'

export function useCarrito() {

    const initialCarrito = () => {
        const localStorageCart = localStorage.getItem('carrito')
        return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    const [data, setData] = useState(db);
    const [carrito, setCarrito] = useState(initialCarrito);

    const MAX_ITEM = 5;
    const MIN_ITEM = 1;

    useEffect(() => {
        localStorage.setItem('carrito', JSON.stringify(carrito))
    }, [carrito])

    function addToCart(item) {

        const indice = carrito.findIndex(auto => auto.id === item.id)

        if (indice >= 0) {
            console.log('el auto ya existe...');
            // ! aca hay dos cosas a tenber en cuenta: 1ero, los state son inmutables, quiere decir que no podemos aplicar algunas propiedades de los arreglos directamente en ellos, 2do, esto tambien evita que haya un retrazo cuando se agreguen elementos al state ,yaque cundo no se cumple esto y mutamos el state va a haber un delay y necesitaremos agregar el siguiente elemento a nuestro array para poder visualizar los cambios ,esto no pasa cuando se evita mutar el state, ademas que no es una buena practica.
            if (carrito[indice].quantity >= MAX_ITEM) return
            const actualizarCarrito = [...carrito]
            actualizarCarrito[indice].quantity++
            setCarrito(actualizarCarrito)
        } else {
            console.log('el auto no existe agregando ...');
            item.quantity = 1;
            setCarrito([...carrito, item])
        }
    }

    function removeCart(id) {
        setCarrito((prevCarrito) => prevCarrito.filter(auto => auto.id !== id));
    }

    function decreaseCar(id) {
        const updateDecrease = carrito.map(auto => {
            if (auto.id === id && auto.quantity > MIN_ITEM) {
                return {
                    ...auto,
                    quantity: auto.quantity - 1
                }
            } else {
                return auto
            }
        })
        setCarrito(updateDecrease)
    }
    function increaseCar(id) {

        const updateIncrease = carrito.map(auto => {
            if (auto.id === id && auto.quantity < 5) {
                return {
                    ...auto,
                    quantity: auto.quantity + 1
                }
            } else {
                return auto
            }
        })
        setCarrito(updateIncrease)
    }

    function vaciarCarrito() {
        setCarrito([])
    }
    // ? State Derivados
    const isEmpty = useMemo(() => carrito.length === 0, [carrito]);
    const total = useMemo(() => carrito.reduce((total, auto) => total + (auto.quantity * auto.price), 0), [carrito])
    // * useMemo se usa para que renderice cuando el elemento o el array de dependencia del elemento cambie, no renderice todo.

    return {
        data,
        carrito,
        addToCart,
        removeCart,
        decreaseCar,
        increaseCar,
        vaciarCarrito,
        isEmpty,
        total
    }

}