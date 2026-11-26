import React from 'react';
import './JobCard.css';


const JobCard = ({ job }) => {

    // Fallbacks for time
    const displayTime  = job.posted_at || job.scraped_at || 'Recently'

    // Format the date
    const formattedTime = new Date(displayTime).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
    });

    // Shows the description
    const snippet = job.description ? job.description.substring(0, 120) + '...' : 'No description available.';

    // Handle Broken logos
    const handleLogoError = (e) => {
        e.target.onerror = null;
        e.target.src = 'https://via.placeholder.com/50?text=Company';
    };

    return (
        <div className="job-card">

            <div className="card-header">
                <img 
                src={job.logo} 
                alt={`${job.company} logo`} 
                className="company-logo"
                onError={handleLogoError}
                />
                <div className="header-text">
                <h3 className="job-title">{job.title}</h3>
                <p className="company-name">{job.company}</p>
                </div>
            </div>

            <div className="card-meta">
                <span className="badge type">{job.job_type}</span>
                <span className="badge location">{job.location}</span>
                <span className="badge source">via {job.source}</span>
            </div>


            <p className="job-snippet">{snippet}</p>

            {job.extracted_skills && job.extracted_skills.length > 0 && (
                <div className="skills-container">
                    {job.extracted_skills.slice(0, 4).map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                    ))}
                </div>
            )}

            <div className="card-footer">
                <span className="time-posted">{formattedTime}</span>
                <a 
                    href={job.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="apply-btn"
                    >
                    View Original
                </a>
            </div>
        </div>
  );

};

export default JobCard;