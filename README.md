# juliointeriano.cloud

My portfolio site — deployed on AWS.

**Live:** https://juliointeriano.cloud

## Architecture
S3 (static hosting) → CloudFront (CDN + HTTPS via ACM) → Route 53 (DNS)

## Stack
Hand-written HTML/CSS/JS — no frameworks. Space Grotesk + IBM Plex Sans.
Scroll-driven SVG circuit animation, light-to-dark theme transition.

## Deploy
aws s3 sync . s3://BUCKET + CloudFront invalidation.
CI/CD with GitHub Actions coming as part of the Cloud Resume Challenge.