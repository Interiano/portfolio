/** The site is exported as plain files, so S3 can serve it. */
export default {
  output: "export",
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};
