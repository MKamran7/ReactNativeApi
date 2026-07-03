import React, {createContext, useContext, useEffect, useState} from "react";



import {load, save} from "../utilis/storage";

export const FavoritesContext = createContext()

const FavoritesProvider = ({children}) => {

    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);
    const KEY = "favorites";


    useEffect (() =>

        {
            (async ()=>

            {
                try

                {


                    const raw = await load(KEY)
                    setFavorites(raw)

                }

                catch (e)

                {
                    console.warn(e)
                }

                finally
                {
                    setLoading(true)
                }

            })()

        }, [])



    useEffect(() => {
        (async() =>
        {
            if (!loading) return
           save(KEY, favorites)})()


    }, [favorites, loading])


    const toggleFavorite = (recipe) => {

        // setFavorites(prev => prev?.find(item => item.id === recipe.id) ?
        //     prev.filter(prev => prev.id !== recipe.id) : [...prev, recipe])

        setFavorites(prev => {
            const list = prev || [];
            const isAlreadyFavorite = list.some(item => item.id === recipe.id);

            if (isAlreadyFavorite) {
                return list.filter(item => item.id !== recipe.id);
            }
            return [...list, recipe];
        });

    }

    const isFavorite = (id) => favorites?.find(item => item.id === id);

    return (<FavoritesContext.Provider value={{favorites, toggleFavorite, isFavorite}}>

        {children}

    </FavoritesContext.Provider>)



}

export const useFavorites = () => useContext(FavoritesContext)

export default FavoritesProvider