import React from 'react'
export default function Card({title,subtitle,children,onClick}){
  return (
    <article className="card" onClick={onClick}>
      {children}
      <div className="card-body">
        <h3>{title}</h3>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
    </article>
  )
}
