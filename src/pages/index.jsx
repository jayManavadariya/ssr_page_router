import React from 'react'
import Quiz from './Quiz'

const index = ({quizData}) => {
  return (
    <div>
      <Quiz datas={quizData} />
    </div>
  )
}

export default index

export async function getServerSideProps(){
  const response = await fetch("https://opentdb.com/api.php?amount=10")
  const json = await response.json()

  return {
    props : {
      quizData : json.results
    },
  }
}