# juliointeriano.cloud

My portfolio: a static Next.js site on Amazon S3 and CloudFront.

**Live:** https://juliointeriano.cloud

## Architecture

S3 (static hosting), CloudFront (CDN and HTTPS via ACM), Route 53 (DNS)

## How a change goes live

1. A change lands on `main`.
2. GitHub Actions builds the site and checks that nothing is missing.
3. The deployment waits for my approval.
4. Once approved, the pipeline logs in to AWS with OIDC (no stored keys), uploads the files to S3 and clears the CloudFront cache.
5. It checks that the live page matches the new build.

The AWS permission is in `infra/github-deploy.yaml`. It can only add files to this site's bucket and clear this site's cache.

## Run it locally

```
pnpm install
pnpm dev
```

## Credit

Based on [portfolio by Dillion Verma](https://github.com/dillionverma/portfolio), MIT license.
