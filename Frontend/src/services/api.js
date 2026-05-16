export const generateLinkage = async (
  startupId,
  mentorId
) => {
  const response = await fetch(
    "http://127.0.0.1:8000/generate-linkage",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startup_id: startupId,
        mentor_id: mentorId,
      }),
    }
  );

  return response.json();
};