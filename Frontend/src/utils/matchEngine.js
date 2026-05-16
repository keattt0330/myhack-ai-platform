export const generateMatches = (startup, mentors) => {
  return mentors
    .map((mentor) => {
      let score = 0;

      // Industry Match
      if (mentor.industry === startup.industry) {
        score += 40;
      }

      // Expertise Match
      mentor.expertise.forEach((skill) => {
        if (
          startup.goals
            .toLowerCase()
            .includes(skill.toLowerCase())
        ) {
          score += 20;
        }
      });

      // Availability
      if (mentor.availability) {
        score += 10;
      }

      return {
        mentor,
        score,
        reason: `Matched based on ${mentor.industry} expertise and relevant skills.`,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};