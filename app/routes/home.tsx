// import { resumes } from "Constants/resumes";
import type { Route } from "./+types/home";
// import { Welcome } from "../welcome/welcome";
import Navbar from "~/Components/Navbar";
import ResumeCard from "~/Components/ResumeCard";
import { Link, useLocation, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream" },
  ];
}

export default function Home() {
  const { auth, fs, kv } = usePuterStore();
  const location = useLocation();
  const [resumeUrl, setResumeUrl] = useState("");
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  useEffect(() => {
    if (!auth.isAuthenticated) navigate("/auth?next=/");
  }, [auth.isAuthenticated]);
  useEffect(() => {
    const fetchResumes = async () => {
      setLoadingResumes(true);
      const resumes = (await kv.list("resume:*", true)) as KVItem[];
      const parsedResumes = resumes?.map((resume) => (
        JSON.parse(resume.value) as Resume
      ));
      console.log("Parsed Resumes: ", parsedResumes);
      setResumes(parsedResumes || []);
      setLoadingResumes(false);
    };
    fetchResumes();
  }, []);
  return (
    <main className="bg-[url('images/bg-main.svg')] bg-cover">
      <Navbar></Navbar>
      <section className="main-section ">
        <div className="page-heading py-16">
          <h1>Track Your Applications & Resume Ratings</h1>
          {!loadingResumes && resumes?.length === 0  ? (
            <h2>No resumes found. Upload your resume to get feedback.</h2>
          ): (

            <h2>Review your submission and check AI-powered feedback</h2>
          )}
        </div>
          {
            loadingResumes && <div className="flex flex-col items-center justify-center">
              <img src="/images/resume-scan-2.gif" className="w-[200px]" />
            </div>
          }
        {!loadingResumes && resumes.length > 0 && (
          <div className="resumes-section">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume}></ResumeCard>
            ))}
          </div>
        )}
        {
          !loadingResumes && resumes?.length === 0 && (
            <div className="flex flex-col mt-10 gap-4 justify-center items-center"> 
            {/* <Link></Link> */}
              <Link className="w-fit primary-button text-xl font-semibold" to="/upload">Upload Resume</Link>
            </div>
          )
        }
      </section>
    </main>
  );
}

// 1:18:00
