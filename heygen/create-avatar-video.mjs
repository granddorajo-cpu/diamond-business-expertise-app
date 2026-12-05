/**
 * Standalone HeyGen avatar-video generator.
 *
 * This file is intentionally separate from index.html and does not change
 * the public portfolio website.
 *
 * Required environment variables:
 *   HEYGEN_API_KEY       - Keep this secret; never commit it to GitHub.
 *   HEYGEN_AVATAR_ID     - Your approved Digital Twin look ID.
 *   HEYGEN_VOICE_ID      - Optional; omit to use the avatar's default voice.
 *
 * Note: GitHub storage does not provide free HeyGen credits. A successful
 * generation is billed/limited by the connected HeyGen workspace.
 */

const apiKey = process.env.HEYGEN_API_KEY;
const avatarId = process.env.HEYGEN_AVATAR_ID;
const voiceId = process.env.HEYGEN_VOICE_ID;

if (!apiKey || !avatarId) {
  throw new Error("Set HEYGEN_API_KEY and HEYGEN_AVATAR_ID before running.");
}

const script = `Business opportunities are everywhere, but recognizing the right ones requires experience, strategic thinking, and the ability to understand markets.

My focus is on business development, identifying growth opportunities, building international partnerships, expanding into new markets, improving commercial performance, and turning business challenges into practical strategies.

I also bring specialized experience in diamonds and luxury watches, including GIA-based diamond grading and evaluation.

My goal is simple: to help businesses discover their potential, build stronger relationships, and achieve sustainable growth.`;

const videoInput = {
  character: {
    type: "avatar",
    avatar_id: avatarId,
  },
  voice: {
    type: "text",
    input_text: script,
    ...(voiceId ? { voice_id: voiceId } : {}),
  },
  background: {
    type: "color",
    value: "#F4F1EA",
  },
};

const response = await fetch("https://api.heygen.com/v2/video/generate", {
  method: "POST",
  headers: {
    "X-Api-Key": apiKey,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  body: JSON.stringify({
    video_inputs: [videoInput],
    dimension: { width: 1920, height: 1080 },
    title: "Mohammad Abuarqoub — Business Growth & International Development",
  }),
});

const payload = await response.json().catch(() => ({}));

if (!response.ok) {
  throw new Error(`HeyGen API error (${response.status}): ${JSON.stringify(payload)}`);
}

const videoId = payload?.data?.video_id;
if (!videoId) {
  throw new Error(`HeyGen did not return a video_id: ${JSON.stringify(payload)}`);
}

console.log(JSON.stringify({ video_id: videoId, status: "submitted" }, null, 2));
