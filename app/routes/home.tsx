import { resumes } from "Constants/resumes";
import type { Route } from "./+types/home";
// import { Welcome } from "../welcome/welcome";
import Navbar from "~/Components/Navbar";
import ResumeCard from "~/Components/ResumeCard";
import { useLocation, useNavigate } from "react-router-dom";
import React, { useEffect } from 'react'
import { usePuterStore } from '~/lib/puter'
export function meta({}: Route.MetaArgs) {

  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream" },
  ];
}

export default function Home() {
    const {auth} = usePuterStore();
    const location = useLocation();

  const navigate = useNavigate();
    useEffect(()=>{
        if(!auth.isAuthenticated) navigate("/auth?next=/")
    },[auth.isAuthenticated])
  return <main className="bg-[url('images/bg-main.svg')] bg-cover">
   <Navbar></Navbar>
    <section className="main-section ">
        <div className="page-heading py-16">
            <h1>
                Track Your Applications & Resume Ratings
            </h1>
            <h2>
                Review your submission and check AI-powered feedback
            </h2>
        </div>

    {
      resumes.length > 0 && (
        <div className="resumes-section">
          {
            resumes.map((resume)=>(
              <ResumeCard key={resume.id} resume = {resume}></ResumeCard>
            ))
          }
        </div>
      )
    }
    </section>
  </main>;
}


// 1:18:00