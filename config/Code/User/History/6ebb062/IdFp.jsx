import React from 'react'

export default function Inner({ data, setData }) {
    return (
        <input type="text" className='border rounded outline-0 p-2' value={data ?? ""} onChange={(e) => setData(e.target.value)} />
    )
}
