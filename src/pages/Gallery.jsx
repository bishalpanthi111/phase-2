import React from 'react'
import PhotoGrid from '../components/PhotoGrid.jsx'
const items = [
  {id:1,url:'/images/photo1.svg',alt:'photo1',caption:'Coastal view'},
  {id:2,url:'/images/photo2.svg',alt:'photo2',caption:'City rooftops'},
  {id:3,url:'/images/photo3.svg',alt:'photo3',caption:'Mountain pass'},
  {id:4,url:'/images/photo4.svg',alt:'photo4',caption:'Waterside'},
  {id:5,url:'/images/photo5.svg',alt:'photo5',caption:'Forest trail'},
  {id:6,url:'/images/photo6.svg',alt:'photo6',caption:'Sunset'}
]
export default function Gallery(){ return (<div><h1>Gallery</h1><p className="lead">Responsive photo grid.</p><PhotoGrid items={items}/></div>) }
