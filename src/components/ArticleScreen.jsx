import './ArticleScreen.css'
import { marked } from 'marked'
import { useEffect, useState } from 'react'

function ArticleScreen({ articleData, onBack }) {
  const [htmlContent, setHtmlContent] = useState('')
  
  useEffect(() => {
    if (!articleData?.content) {
      return
    }
    
    // Configure marked options for better rendering
    marked.setOptions({
      breaks: true,
      gfm: true,
      sanitize: false // We trust Medium content
    })
    
    // Convert markdown to HTML
    const html = marked.parse(articleData.content)
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHtmlContent(html)
  }, [articleData])

  if (!articleData) return null

  return (
    <div className="article-screen">
      <header className="article-header">
        <div className="header-content">
          <button className="back-button" onClick={onBack}>
            ← Back
          </button>
        </div>
      </header>

      <article className="article-content">
        <div 
          className="article-body"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
    </div>
  )
}

export default ArticleScreen
