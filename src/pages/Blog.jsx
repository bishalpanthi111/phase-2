import React, {useState, useEffect} from 'react'
import axios from 'axios'
import PostForm from '../components/PostForm.jsx'

export default function Blog(){
  const [posts,setPosts]=useState([])
  useEffect(()=>{ axios.get('/api/posts').then(r=>setPosts(r.data)).catch(()=>{/*ignore*/}) },[])
  function onCreated(p){ setPosts([p,...posts]) }
  return (
    <div>
      <h1>Blog</h1>
      <p className="lead">Short, semantic blog entries showcasing accessible article structure.</p>
      <PostForm onCreated={onCreated} />
      <section className="posts">
        {posts.length===0 && <article className="post"><h2>No posts yet</h2></article>}
        {posts.map(p=>(
          <article key={p.id} className="post">
            <header><h2>{p.title}</h2><p className="meta">By {p.author || 'You'} • {new Date(p.createdAt).toLocaleDateString()}</p></header>
            <p>{p.body}</p>
            <a className="link" href="#">Read full post →</a>
          </article>
        ))}
      </section>
    </div>
  )
}
