import React, { useContext } from 'react'

export default function ShowMovieList() {
    const [movieList, setMovieList] = useContext()
    return (
        <>
            <h1 className='mt-2 font-bold text-xl'>Movie Title</h1>
        </>
    )
}
