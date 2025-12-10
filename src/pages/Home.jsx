import React from 'react'
import Card from '../components/Card.jsx'
export default function Home(){
  return (
    <div>
      <h1>Welcome to WanderCraft</h1>
      <p className="lead">An accessible travel blog converted to React.</p>
      <section style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <Card title="Iceland — Dramatic Landscapes">
          <img src="/images/iceland.svg" alt="Iceland"/>
          <p>Rugged coastlines, geothermal pools and midnight sun tips.</p>
        </Card>
        <Card title="Packing light for variable weather">
          <p>Layering is your friend.</p>
        </Card>
      </section>
    </div>
  )
}
