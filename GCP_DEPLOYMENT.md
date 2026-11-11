# Engineering Atlas --- Google Cloud Deployment Guide

This document describes how to build and deploy the Engineering Atlas
static website to Google Cloud Platform (GCP).

It is separate from `README.md`: the README describes the application,
routes, interface, and components; this document describes
infrastructure and deployment operations.

## 1. Deployment architecture

``` text
Browser
  |
  | https://engineering-atlas.sarweshwaranrs.in
  v
GoDaddy DNS
  |
  | A record -> 34.36.51.152
  v
GCP Global External Application Load Balancer
  |
  +-- Global forwarding rule :80
  |
  +-- Global forwarding rule :443
        |
        v
     Target proxy
        |
        v
     URL map
        |
        v
     Backend bucket
        |
        v
     Cloud Storage bucket
     engineering-atlas-09-frontend
```

Cloud Storage stores the static export. The global external Application
Load Balancer exposes it through a global IP address and the custom
domain. A Google-managed SSL certificate provides HTTPS.

## 2. Existing GCP resources

  Resource                    Name / value
  --------------------------- -------------------------------------------
  GCP project ID              `engineering-atlas-09`
  Project number              `xxxxxxxxx3029`
  Cloud Storage bucket        `engineering-atlas-09-frontend`
  Bucket location             `ASIA-SOUTH1`
  Storage class               `STANDARD`
  Backend bucket              `engineering-atlas-backend`
  URL map                     `engineering-atlas-url-map`
  Global static IP resource   `engineering-atlas-ip`
  Global IP address           `34.36.51.152`
  HTTP target proxy           `engineering-atlas-http-proxy`
  HTTPS target proxy          `engineering-atlas-https-proxy`
  HTTP forwarding rule        `engineering-atlas-http-forwarding-rule`
  HTTPS forwarding rule       `engineering-atlas-https-forwarding-rule`
  SSL certificate             `engineering-atlas-cert`
  Custom domain               `engineering-atlas.sarweshwaranrs.in`

The bucket uses uniform bucket-level access and is intended to remain
private. The load balancer service account has
`roles/storage.objectViewer` on the bucket.

## 3. Prerequisites

-   A working Next.js project configured for static export.
-   Node.js and npm installed.
-   Google Cloud CLI (`gcloud`) installed.
-   An authenticated Google account with permission to manage the
    project.
-   Billing enabled on the GCP project.
-   A domain and access to its DNS settings.

Authenticate and select the project:

``` powershell
gcloud auth login
gcloud config set project engineering-atlas-09
gcloud config get-value project
```

The final command should print `engineering-atlas-09`.

Enable required APIs if they are not already enabled:

``` powershell
gcloud services enable storage.googleapis.com
gcloud services enable compute.googleapis.com
```

## 4. Configure Next.js for static export

Check `next.config.ts`. It should include static export and unoptimized
images if the project uses the Next.js Image component without a custom
image optimization service.

``` ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

Use the existing project configuration if it already provides equivalent
settings. Do not overwrite other required Next.js options.

Static export constraints:

-   Every dynamic route must be generated at build time.
-   Dynamic routes need `generateStaticParams()`.
-   Next.js API routes and Server Actions cannot run as part of this
    static deployment.
-   Forms that submit data need an external service or separately
    deployed backend.

## 5. Build the application

From the project root:

``` powershell
npm install
npm run build
```

Confirm that the `out` directory exists:

``` powershell
Get-ChildItem .\out
```

Inspect important output paths (adjust if your application routes
differ):

``` powershell
Test-Path .\out\index.html
Test-Path .\out\about\index.html
Test-Path .\out\concepts\index.html
Test-Path .\out\projects\index.html
Test-Path .\out\roadmaps\index.html
```

## 6. Create the Cloud Storage bucket (one-time setup)

This section is for a new environment only. The current deployment
already has the bucket `engineering-atlas-09-frontend`; do not recreate
it.

``` powershell
gcloud storage buckets create gs://engineering-atlas-09-frontend `
  --location=ASIA-SOUTH1 `
  --default-storage-class=STANDARD `
  --uniform-bucket-level-access
```

Keep the bucket private. Do not make it publicly readable just to serve
the site through the load balancer.

## 7. Upload or update the static website

After each successful production build, synchronize `out` to the bucket:

``` powershell
gcloud storage rsync .\out gs://engineering-atlas-09-frontend --recursive
```

This uploads new and changed files. By default, it does not remove
remote objects absent from the local source.

If you intentionally want the bucket to exactly match the current `out`
directory, review the impact before using a deletion option such as
`--delete-unmatched-destination-objects`. A mistaken deletion can remove
live assets.

List bucket contents:

``` powershell
gcloud storage ls gs://engineering-atlas-09-frontend
```

## 8. Backend bucket and load balancer (one-time setup)

These resources already exist in the current project. Run these commands
only when setting up a new environment, not for every deployment.

Create a backend bucket:

``` powershell
gcloud compute backend-buckets create engineering-atlas-backend `
  --gcs-bucket-name=engineering-atlas-09-frontend
```

Grant the load balancer service account read access to the private
bucket. The project number is `1034775303029`:

``` powershell
gcloud storage buckets add-iam-policy-binding gs://engineering-atlas-09-frontend `
  --member="serviceAccount:service-1034775303029@https-lb.iam.gserviceaccount.com" `
  --role="roles/storage.objectViewer"
```

Verify the binding:

``` powershell
gcloud storage buckets get-iam-policy gs://engineering-atlas-09-frontend
```

Create a URL map:

``` powershell
gcloud compute url-maps create engineering-atlas-url-map `
  --default-backend-bucket=engineering-atlas-backend
```

Reserve a global IPv4 address:

``` powershell
gcloud compute addresses create engineering-atlas-ip `
  --ip-version=IPV4 `
  --global
```

Retrieve the address:

``` powershell
gcloud compute addresses describe engineering-atlas-ip `
  --global `
  --format="get(address)"
```

Create the HTTP proxy and forwarding rule:

``` powershell
gcloud compute target-http-proxies create engineering-atlas-http-proxy `
  --url-map=engineering-atlas-url-map
```

``` powershell
gcloud compute forwarding-rules create engineering-atlas-http-forwarding-rule `
  --load-balancing-scheme=EXTERNAL_MANAGED `
  --network-tier=PREMIUM `
  --address=engineering-atlas-ip `
  --target-http-proxy=engineering-atlas-http-proxy `
  --global `
  --ports=80
```

## 9. Configure DNS in GoDaddy

In GoDaddy, open DNS management for `sarweshwaranrs.in` and add:

  Field         Value
  ------------- ------------------------
  Type          `A`
  Host / Name   `engineering-atlas`
  Points to     `34.36.51.152`
  TTL           Default or 600 seconds

Enter only `engineering-atlas` in the Host field if GoDaddy expects the
host label rather than the full domain.

Verify DNS:

``` powershell
nslookup engineering-atlas.sarweshwaranrs.in
```

The returned address should be `34.36.51.152`.

DNSSEC is not required for HTTPS. Do not change nameservers or DNSSEC
settings as part of ordinary certificate provisioning unless
intentionally configuring DNSSEC with the DNS provider.

## 10. Create and attach the Google-managed SSL certificate

The certificate already exists in the current project. For a new
environment, create it:

``` powershell
gcloud compute ssl-certificates create engineering-atlas-cert `
  --domains=engineering-atlas.sarweshwaranrs.in `
  --global
```

Create the HTTPS target proxy:

``` powershell
gcloud compute target-https-proxies create engineering-atlas-https-proxy `
  --url-map=engineering-atlas-url-map `
  --ssl-certificates=engineering-atlas-cert
```

Create the HTTPS forwarding rule using the same reserved IP:

``` powershell
gcloud compute forwarding-rules create engineering-atlas-https-forwarding-rule `
  --load-balancing-scheme=EXTERNAL_MANAGED `
  --network-tier=PREMIUM `
  --address=engineering-atlas-ip `
  --target-https-proxy=engineering-atlas-https-proxy `
  --global `
  --ports=443
```

Check certificate provisioning:

``` powershell
gcloud compute ssl-certificates describe engineering-atlas-cert `
  --global `
  --format="yaml(name,managed.status,managed.domainStatus)"
```

Wait until both the certificate status and the domain status are
`ACTIVE`. Provisioning can take time. Do not repeatedly delete and
recreate a certificate that is still provisioning.

## 11. Verify the deployment

Check the HTTPS forwarding rule:

``` powershell
gcloud compute forwarding-rules describe engineering-atlas-https-forwarding-rule `
  --global `
  --format="yaml(name,IPAddress,IPProtocol,portRange)"
```

Check the certificate:

``` powershell
gcloud compute ssl-certificates describe engineering-atlas-cert `
  --global `
  --format="yaml(name,managed.status,managed.domainStatus)"
```

Test the website response:

``` powershell
curl.exe -I https://engineering-atlas.sarweshwaranrs.in
```

Open the website:

https://engineering-atlas.sarweshwaranrs.in

Test important routes, static assets, browser console errors, and mobile
layouts. A successful response for the home page alone does not prove
every route and asset is correct.

## 12. Routine deployment after future code changes

For normal releases, the workflow is much shorter:

``` powershell
Set-Location D:\Project\mysite
npm install
npm run build
gcloud storage rsync .\out gs://engineering-atlas-09-frontend --recursive
curl.exe -I https://engineering-atlas.sarweshwaranrs.in
```

The bucket, backend bucket, URL map, IP address, proxies, forwarding
rules, DNS record, and SSL certificate are infrastructure resources.
They should not need to be recreated for each application release.

## 13. View resources in Google Cloud Console

Select project `engineering-atlas-09` in the console.

-   **Cloud Storage:** Storage → Buckets →
    `engineering-atlas-09-frontend`
-   **Load balancer:** Network Services → Load balancing
-   **IP address:** VPC network → IP addresses
-   **Certificates:** Open the load balancer frontend configuration or
    inspect Compute Engine SSL certificates
-   **IAM:** Cloud Storage → Buckets → bucket → Permissions
-   **Enabled APIs:** APIs & Services → Enabled APIs & services
-   **Billing:** Billing → Reports

Console navigation labels can change over time.

## 14. Cost and operational notes

-   A global external Application Load Balancer can incur charges even
    when traffic is low.
-   A reserved static external IP and Cloud Storage usage may also
    contribute to cost, depending on usage and current pricing rules.
-   Cloud CDN is currently disabled for this backend bucket.
-   Cloud DNS is not used; DNS is managed through GoDaddy.
-   Cloud Run, App Engine, GKE, Cloud SQL, and Memorystore are not part
    of the current static frontend deployment.
-   Review GCP Billing reports and budgets regularly.

For current pricing, consult [Google Cloud
pricing](https://cloud.google.com/pricing).

## 15. Troubleshooting checklist

### DNS does not resolve to the expected IP

``` powershell
nslookup engineering-atlas.sarweshwaranrs.in
```

Confirm the GoDaddy A record points to `34.36.51.152`.

### Certificate remains in PROVISIONING

-   Confirm DNS resolves to the load balancer's global IP.
-   Confirm the HTTPS forwarding rule exists on port `443`.
-   Confirm the certificate is attached to the HTTPS target proxy.
-   Allow time for Google to provision the certificate.
-   Inspect the certificate's `managed.domainStatus` output.

### Website returns 403

-   Confirm the backend bucket points to the intended Cloud Storage
    bucket.
-   Confirm the load balancer service account has
    `roles/storage.objectViewer`.
-   Check that the requested object exists in the bucket.

### Website returns 404

-   Confirm the requested route was exported into `out`.
-   Confirm the corresponding object was uploaded.
-   Check trailing-slash and static export routing behavior.
-   Check whether the route has a generated `index.html`.

### New changes are not visible

-   Confirm `npm run build` completed successfully.
-   Confirm the latest `out` contents were synchronized.
-   Inspect the corresponding object in Cloud Storage.
-   Check browser caching and reload the page.

------------------------------------------------------------------------

**Current live URL:** https://engineering-atlas.sarweshwaranrs.in
