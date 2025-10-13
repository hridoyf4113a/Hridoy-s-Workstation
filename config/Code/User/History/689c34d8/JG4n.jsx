import React from 'react'
import ListAndInputs from './components/ListAndInputs'
import { getMovies } from '@/lib/FetchData'

export default async function Notes() {

    const movies = await getMovies();
    return (
        <ListAndInputs movies={movies} />
    )
}
