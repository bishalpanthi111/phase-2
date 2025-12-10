import React, {useState} from 'react'
export default function Contact(){
  const [name,setName]=useState(''); const [msg,setMsg]=useState(''); const [sent,setSent]=useState(false)
  function submit(e){ e.preventDefault(); setSent(true); setName(''); setMsg('') }
  return (
    <div>
      <h1>Contact</h1>
      {sent ? <p>Thanks — message sent.</p> : (
        <form onSubmit={submit}>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/>
          <textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Message" required/>
          <button type="submit">Send</button>
        </form>
      )}
    </div>
  )
}
