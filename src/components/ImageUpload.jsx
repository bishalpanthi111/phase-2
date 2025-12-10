import React, {useState} from 'react'
import axios from 'axios'
export default function ImageUpload({onUploaded}){
  const [file,setFile]=useState(null)
  const [preview,setPreview]=useState(null)
  const [status,setStatus]=useState('')
  function onChange(e){
    const f = e.target.files?.[0] ?? null
    setFile(f)
    setPreview(f? URL.createObjectURL(f): null)
  }
  async function submit(e){
    e.preventDefault()
    if(!file) return setStatus('Select a file')
    const fd = new FormData()
    fd.append('image',file)
    setStatus('Uploading...')
    try{
      const res = await axios.post('/api/images', fd, { headers: {'Content-Type':'multipart/form-data'} })
      setStatus('Uploaded')
      onUploaded && onUploaded(res.data)
    }catch(err){ setStatus('Upload failed') }
  }
  return (
    <form onSubmit={submit}>
      <input type="file" accept="image/*" onChange={onChange}/>
      {preview && <img src={preview} alt="preview" style={{width:180}}/>}
      <div><button type="submit">Upload</button></div>
      <div>{status}</div>
    </form>
  )
}
