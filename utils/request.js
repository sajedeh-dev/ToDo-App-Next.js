import { toast } from "react-toastify";

// Sends a JSON request, shows an error toast on failure.
// Returns the response body on success, otherwise null.
async function request(url, method = "GET", body) {
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    if (data.status === "success") return data;

    toast.error(data.message || "Something went wrong!");
  } catch (err) {
    console.error(err);
    toast.error("Could not reach the server. Please try again.");
  }
  return null;
}

export { request };
