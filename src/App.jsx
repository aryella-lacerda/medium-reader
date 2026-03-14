import { useState } from 'react'
import './App.css'
import InputScreen from './components/InputScreen'
import ArticleScreen from './components/ArticleScreen'

function App() {
  const [screen, setScreen] = useState('input')
  const [articleData, setArticleData] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleArticleSubmit = ({ url, content, title }) => {
    setArticleData({ url, content, title })
    setErrorMessage('')
    setScreen('article')
  }

  const handleError = (error) => {
    setErrorMessage(error)
  }

  const handleBack = () => {
    setScreen('input')
    setArticleData(null)
    setErrorMessage('')
  }

  return (
    <main className="app-container">
      {errorMessage ? <p className="error-message">{errorMessage}</p> : null}
      {screen === 'input' ? (
        <InputScreen onArticleSubmit={handleArticleSubmit} onError={handleError} />
      ) : (
        <ArticleScreen articleData={articleData} onBack={handleBack} />
      )}
    </main>
  )
}

export default App
