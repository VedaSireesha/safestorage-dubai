"use server"

export async function submitQuoteFormAlt(formData: FormData) {
  try {
    // Extract form data
    const customer_name = formData.get("customer_name")?.toString() || ""
    const customer_email = formData.get("customer_email")?.toString() || ""
    const customer_contact1 = formData.get("customer_contact1")?.toString() || ""
    const storage_type = formData.get("storage_type")?.toString() || ""
    const storage_size = formData.get("storage_size")?.toString() || ""

    // Log the data for debugging
    console.log("Form data received:", {
      customer_name,
      customer_email,
      customer_contact1,
      storage_type,
      storage_size,
    })

    // Create a simple object for the request body
    const requestBody = {
      customer_name,
      customer_email,
      customer_contact1,
      storage_type,
      storage_size,
    }

    // Try a direct fetch with minimal options
    const response = await fetch("https://safestorage.in/back/app/insert_customer_details_dubai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    // For debugging
    console.log("Response status:", response.status)

    try {
      const responseData = await response.json()
      console.log("Response data:", responseData)
    } catch (e) {
      const responseText = await response.text()
      console.log("Response text:", responseText)
    }

    // Return success with redirect flag instead of using redirect()
    if (response.ok) {
      return {
        success: true,
        shouldRedirect: true,
        redirectUrl: "/thank-you",
      }
    }

    // Return error if the request failed
    return {
      success: false,
      message: `Error: ${response.status}`,
    }
  } catch (error) {
    console.error("Form submission error:", error)
    return {
      success: false,
      message: "An error occurred while submitting the form.",
    }
  }
}
