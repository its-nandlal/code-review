import './App.css'
import "prismjs/themes/prism-tomorrow.css"

import Editor from "react-simple-code-editor"
import axios from 'axios'
import prism from 'prismjs'

import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { useEffect, useState } from 'react'
function App() {


  const [code, SetCode] = useState(`sda ++ 2`)
  const [review, SetReview] = useState(``)

  useEffect(()=>{ prism.highlightAll() },[])





  async function reviewCode () {
   const response = await  axios.post('http://localhost:3000/ai/get-review', { code})
   SetReview(response.data) 
  
  }


  return (
    <>
    <main>


     <div className="left">
      <div className="code">
        <Editor
          value={code}
          onValueChange={SetCode}
          highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
          padding={10}
          style={{
            fontFamily: '"Fira Code", "Fira Mono", monospace',
            fontSize: 16,
            border: "1px solid #ddd",
            borderRadius: "1rem",
            outlineColor: "#000 !important",
            userSelect: "none",
            height: "100%",
            width: "100%"
          }}>

          </Editor>
      </div>
      <div
      onClick={reviewCode} className="review">Review</div>
     </div>

     <div className="right">
      
      <Markdown
       remarkPlugins={[remarkGfm]}
      style={{ fontSize: "16px", width: "100%", height: "100%", overflowY: "scroll"}}>
      {review}
      </Markdown>
      </div>

    </main>
    </>
  )
}


export default App
