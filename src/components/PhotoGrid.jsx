import React from 'react'
export default function PhotoGrid({items}){
  return (
    <section className="photo-grid" aria-label="Photo gallery">
      {items.map((it)=>(
        <figure key={it.id}>
          <img src={it.url} alt={it.alt}/>
          <figcaption>{it.caption}</figcaption>
        </figure>
      ))}
    </section>
  )
}
