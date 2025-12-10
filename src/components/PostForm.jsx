import React, {useState} from 'react'
import axios from 'axios'
export default function PostForm({onCreated}){
  const [title,setTitle]=useState('')
  const [body,setBody]=useState('')
  const [tags,setTags]=useState('')
  async function submit(e){
    e.preventDefault()
    const payload = {title,body,tags: tags.split(',').map(t=>t.trim()).filter(Boolean)}
    const res = await axios.post('/api/posts', payload)
    onCreated && onCreated(res.data)
    setTitle(''); setBody(''); setTags('')
  }
  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required/>
      <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Content" required/>
      <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags (comma)"/>
      <button type="submit">Create Post</button>
    </form>
  )
}
