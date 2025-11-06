import React, {useState} from "react"
 import QuestionList from "./QuestionList"
 import QuizCss from "./Quiz.css"
export default function Quiz(){
    const questions = [
        {
            question: "What is the capital of France?",
            options: ["Berlin", "Madrid", "Paris", "Rome"],
            answer: "Paris"
        },

        {
            question: "Which planet is known as the Red Planet?",
            options:["Earth", "Mars", "Jupiter", "Saturn"],
            answer: "Mars"
        },
        {
        question: "Who wrote 'To Kill a Mockingbird'?",
            options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"],
            answer: "Harper Lee"
        },
        {
        question: "What is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: "Pacific Ocean"

        }
    ]
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [currentAnswer, setCurrentAnswer] = useState("null")
    const handleClick = (option)=>{
        setCurrentAnswer(option)
    }
    const handleNextQuestion = ()=>{
        setCurrentQuestionIndex(currentQuestionIndex +  1)
        setCurrentAnswer(null)
    }
        
    return (
        <div>
    
            {currentQuestionIndex < questions.length ? <div>
            <QuestionList question={questions[currentQuestionIndex].question}
                options={questions[currentQuestionIndex].options} handleClick=
                {handleClick} currentAnswer={currentAnswer}/>
                <button disabled={currentAnswer === null} className={currentAnswer === null ? "button-disable" : "button"}onClick={handleNextQuestion}>Next Question</button>
            </div> :"You Have Successfully Completed All The Questions!"}
            
        </div>
    )
}