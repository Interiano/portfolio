import { Icons } from "@/components/icons";
import { HomeIcon, BriefcaseBusiness, Award, FolderGit2, Route, Mail } from "lucide-react";
export const DATA = {
  name: "Julio Interiano", initials: "JI", url: "https://juliointeriano.cloud",
  description: "Julio Interiano, AWS Certified Solutions Architect. I design and build apps on AWS, and I'm currently working as IT support.",
  summary: "I ran a bar program, a job where every night is live production and the details decide everything. In February 2026 I bet on myself and went all in on cloud engineering.\n\nSince then I have earned two AWS certifications, put real apps online, and started working in IT support. I learn by building, debug by reading, and write everything down.",
  avatarUrl: "./me.webp",
  skills: ["Lambda", "EC2", "DynamoDB", "S3", "VPC", "CloudFront", "Route 53", "API Gateway", "ACM", "IAM", "Cognito", "AWS SAM", "EventBridge", "SES", "CloudWatch", "Python", "Bash", "Linux", "Git and GitHub"],
  navbar: [ { href: "#hero", icon: HomeIcon, label: "Home" }, { href: "#work", icon: BriefcaseBusiness, label: "Work" }, { href: "#certifications", icon: Award, label: "Certifications" }, { href: "#projects", icon: FolderGit2, label: "Projects" }, { href: "#journey", icon: Route, label: "Journey" }, { href: "#contact", icon: Mail, label: "Contact" } ],
  contact: { email: "interiano88.julio@gmail.com", social: {
    GitHub: { name: "GitHub", url: "https://github.com/Interiano", icon: Icons.github, navbar: true },
    LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/julio-interiano-80b089122", icon: Icons.linkedin, navbar: true },
    Email: { name: "Email", url: "mailto:interiano88.julio@gmail.com", icon: Icons.email, navbar: false } } },
  work: [{"company": "IT Support", "title": "Current role", "start": "Dec 2026", "end": "Present", "description": "Supporting people and their technology on site. Studying cloud engineering every day.", "icon": "monitor"}, {"company": "El Encanto, Santa Barbara", "title": "Lead Bartender", "start": "2024", "end": "2026", "description": "Led the bar program under steady high volume. Ran inventory and par control, the same work Barback now handles.", "icon": "martini"}, {"company": "Rosewood Miramar Beach, Montecito", "title": "Lead Bartender", "start": "2023", "end": "2024", "description": "Curated a cocktail menu for the hotel. Worked with the Director of Bars to develop the bar program.", "icon": "martini"}], certifications: [{"school": "AWS Certified Solutions Architect – Associate", "degree": "Designing secure, reliable systems on AWS", "date": "Sep 2026"}, {"school": "AWS Certified Cloud Practitioner", "degree": "The foundations of AWS", "date": "May 2026"}],
  projects: [
  {
    "title": "Barback",
    "href": "https://barback.juliointeriano.cloud",
    "dates": "November 2026",
    "description": "Built for the job I know best. Staff count stock against par levels, and the owner sends the order with one button. Every AWS resource is written as code.",
    "technologies": [
      "React",
      "AWS SAM",
      "Cognito",
      "API Gateway",
      "Lambda",
      "DynamoDB",
      "CloudFront",
      "SES"
    ],
    "links": [
      {
        "type": "Website",
        "href": "https://barback.juliointeriano.cloud",
        "icon": <Icons.globe className="size-3" />
      },
      {
        "type": "Source",
        "href": "https://github.com/Interiano/barback",
        "icon": <Icons.github className="size-3" />
      }
    ],
    "image": "./barback.webp",
    "video": ""
  },
  {
    "title": "LILO",
    "href": "https://lilo.juliointeriano.cloud",
    "dates": "September 2026",
    "description": "Lock In and Log Off: a habit tracker with an attitude. Each person sees only their own data, and streaks are scored at midnight in their own time zone.",
    "technologies": [
      "Cognito",
      "API Gateway",
      "Lambda",
      "DynamoDB",
      "EventBridge",
      "Route 53"
    ],
    "links": [
      {
        "type": "Website",
        "href": "https://lilo.juliointeriano.cloud",
        "icon": <Icons.globe className="size-3" />
      },
      {
        "type": "Source",
        "href": "https://github.com/Interiano/lilo",
        "icon": <Icons.github className="size-3" />
      }
    ],
    "image": "./lilo.webp",
    "video": ""
  },
  {
    "title": "Zero-To-Hero",
    "href": "https://d3ihrr4k39rrr.cloudfront.net",
    "dates": "June 2026",
    "description": "A serverless habit tracker built from scratch: three Python functions behind an API, with a front end served worldwide through CloudFront.",
    "technologies": [
      "Python",
      "Lambda",
      "API Gateway",
      "DynamoDB",
      "S3",
      "CloudFront"
    ],
    "links": [
      {
        "type": "Website",
        "href": "https://d3ihrr4k39rrr.cloudfront.net",
        "icon": <Icons.globe className="size-3" />
      },
      {
        "type": "Source",
        "href": "https://github.com/Interiano/zero-to-hero",
        "icon": <Icons.github className="size-3" />
      }
    ],
    "image": "./zero-blue.webp",
    "video": ""
  },
  {
    "title": "The 9 AM bot",
    "href": "https://github.com/Interiano/job-alert-system",
    "dates": "June 2026",
    "description": "A schedule wakes a function that scans the job market, remembers what it has already seen, and emails only the new postings.",
    "technologies": [
      "EventBridge",
      "Lambda",
      "DynamoDB",
      "SES"
    ],
    "links": [
      {
        "type": "Source",
        "href": "https://github.com/Interiano/job-alert-system",
        "icon": <Icons.github className="size-3" />
      }
    ],
    "image": "./bot-blue.webp",
    "video": ""
  }
], journey: [{"day": 1, "dates": "February 17, 2026", "title": "All in", "description": "Left a hospitality career to learn the cloud full-time."}, {"day": 6, "dates": "February 22, 2026", "title": "Opened my AWS account", "description": "The start of hands-on practice in the cloud."}, {"day": 28, "dates": "March 16, 2026", "title": "Started the AWS modules", "description": "AWS Cloud Practitioner Essentials: free learning content, straight from AWS."}, {"day": 70, "dates": "April 27, 2026", "title": "Finished the last AWS module", "description": "AWS Cloud Practitioner Essentials, done in six weeks."}, {"day": 78, "dates": "May 5, 2026", "title": "This portfolio goes live", "description": "I registered juliointeriano.cloud and put my first site on AWS."}, {"day": 91, "dates": "May 18, 2026", "title": "Passed AWS Cloud Practitioner", "description": "First boss defeated, ahead of schedule."}, {"day": 111, "dates": "June 7, 2026", "title": "The 9 AM bot runs", "description": "My first real system. My first app, Zero-To-Hero, was live by now too."}, {"day": 149, "dates": "July 15, 2026", "title": "Eight study weeks in a row", "description": "A weekly streak on Udemy since May, with 20 hours of lessons in June alone."}, {"day": 167, "dates": "August 2, 2026", "title": "Picked up the practice exams", "description": "Full practice tests for AWS Solutions Architect. Five weeks later, I passed."}, {"day": 180, "dates": "August 15, 2026", "title": "The 180-day plan ends", "description": "The plan ended. I kept learning, kept building, and kept counting."}, {"day": 205, "dates": "September 9, 2026", "title": "Passed AWS Solutions Architect – Associate", "description": "Second boss defeated."}, {"day": 215, "dates": "September 19, 2026", "title": "LILO goes live", "description": "Real sign-in, streaks, and private data for every user."}, {"day": 266, "dates": "November 9, 2026", "title": "Barback goes live", "description": "I took the job I knew best and built an app for it."}, {"day": 284, "dates": "November 27, 2026", "title": "Applied for an IT support job", "description": "Time to put the training to work."}, {"day": 297, "dates": "December 10, 2026", "title": "Got the offer", "description": "I said yes the same day."}, {"day": 313, "dates": "December 26, 2026", "title": "Still counting", "description": "Working in IT support and learning something new every day."}],
};
