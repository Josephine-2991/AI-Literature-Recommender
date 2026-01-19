import React from 'react'
import './App.css'
import SelectOptions from './components/options/Options.jsx'
import GenreList from './store/genre.json'

function App() {
  
  return (
    <>
      <section className='ai-literature-recommender'>
        <SelectOptions 
        placeholder="Please select a genre" 
        id="genre"
        options={GenreList}/>

        <SelectOptions 
        placeholder="Please select a mood" 
        id="mood"
        options={[]}/>

        <SelectOptions 
        placeholder="Please select a level" 
        id="level"
        options={[]}/>
      </section>
    </>
  )
}

export default App
