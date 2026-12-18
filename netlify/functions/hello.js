// This file is a sample handler for Netlify Functions.
// Add functions here if you want to move Next.js API routes to Netlify Functions.

exports.handler = async function(event, context) {
  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Netlify Functions is working!" })
  };
};
