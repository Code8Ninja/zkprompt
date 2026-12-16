import type { RawTerm } from "./types";

export const image: RawTerm[] = [
  {
    term: "Subject",
    level: "Beginner",
    aka: ["main object", "what is in the picture", "focus"],
    short: "The main thing the image is about.",
    explain:
      "Image models weigh the first words most. Start with a concrete subject plus 2-3 identifying details (age, clothing, colour, pose).",
    example: "A elderly fisherman with a weathered face, wearing a yellow raincoat, holding a lantern.",
    tip: "One clear subject beats a crowded list. Add secondary elements after.",
  },
  {
    term: "Style",
    level: "Beginner",
    aka: ["art style", "look", "aesthetic", "visual style"],
    short: "The overall visual look: anime, watercolor, cinematic, flat vector...",
    explain:
      "Style words pull the whole image toward a known look. Use one main style; mixing too many creates mush.",
    example: "Studio Ghibli-inspired hand-painted animation style, soft pastel palette.",
    avoid: "Naming a living artist to copy their exact work. Describe the qualities instead.",
  },
  {
    term: "Medium",
    level: "Beginner",
    aka: ["material", "technique", "oil painting", "3D render", "pencil sketch"],
    short: "What the image looks like it was made with.",
    explain:
      "Photo, oil painting, ink drawing, clay 3D render, paper cut-out. The medium sets texture and realism.",
    example: "Oil painting on canvas with visible brush strokes.",
  },
  {
    term: "Composition / Framing",
    level: "Intermediate",
    aka: ["layout", "rule of thirds", "centered", "symmetry", "negative space"],
    short: "Where things sit in the frame.",
    explain:
      "Composition words steer placement: centered, rule of thirds, symmetrical, lots of negative space for text.",
    example: "Subject on the left third, large empty sky on the right for headline text.",
    tip: "Designing a poster or thumbnail? Say 'leave empty space at the top for title'.",
  },
  {
    term: "Shot Type",
    level: "Beginner",
    aka: ["close-up", "wide shot", "portrait", "full body", "macro"],
    short: "How close the camera is to the subject.",
    explain:
      "Extreme close-up, close-up, medium, full-body and wide/establishing shots change how much of the subject is shown.",
    example: "Medium close-up portrait, head and shoulders.",
  },
  {
    term: "Camera Angle",
    level: "Intermediate",
    aka: ["low angle", "high angle", "bird's-eye", "top-down", "eye level", "dutch angle"],
    short: "Where the camera is positioned relative to the subject.",
    explain:
      "Low angle makes subjects powerful; high angle makes them small; top-down is great for flat-lay food or maps.",
    example: "Low-angle shot looking up at the skyscraper, dramatic perspective.",
  },
  {
    term: "Lens & Depth of Field",
    level: "Advanced",
    aka: ["35mm", "85mm", "bokeh", "shallow depth of field", "wide-angle", "f/1.8", "macro lens"],
    short: "Photography terms that shape focus, blur and perspective.",
    explain:
      "85mm f/1.8 gives flattering portraits with blurry backgrounds (bokeh). 24mm wide-angle exaggerates space. Models learned these terms from photo captions.",
    example: "Portrait shot on an 85mm lens at f/1.8, creamy bokeh background.",
  },
  {
    term: "Lighting",
    level: "Beginner",
    aka: ["golden hour", "rim light", "soft light", "studio light", "neon", "backlit", "volumetric"],
    short: "The direction, quality and colour of the light.",
    explain:
      "Lighting is the strongest mood switch after style. Golden hour = warm and soft, rim light = glowing outline, volumetric = visible light rays.",
    example: "Soft golden-hour backlight with a gentle rim light on her hair.",
  },
  {
    term: "Color Palette",
    level: "Beginner",
    aka: ["colors", "colour scheme", "monochrome", "pastel", "high contrast", "hex"],
    short: "The set of colours in the image.",
    explain:
      "Name 2-4 colours or a scheme: pastel, monochrome, teal-and-orange, earth tones. Some tools accept hex codes.",
    example: "Limited palette: deep navy, warm cream and a single coral accent.",
  },
  {
    term: "Mood / Atmosphere",
    level: "Beginner",
    aka: ["vibe", "feeling", "ambience", "emotion", "cozy", "eerie"],
    short: "The feeling of the scene.",
    explain:
      "Words like cozy, eerie, nostalgic, serene influence light, colour and details together.",
    example: "Cozy, nostalgic rainy evening atmosphere, warm window glow.",
  },
  {
    term: "Aspect Ratio",
    level: "Beginner",
    aka: ["size", "dimensions", "16:9", "1:1", "9:16", "portrait", "landscape"],
    short: "The width-to-height shape of the image.",
    explain:
      "1:1 square for feeds, 9:16 for stories/reels/phone wallpaper, 16:9 for YouTube/desktop, 3:2 for photos, 4:5 for Instagram portraits.",
    example: "Aspect ratio 9:16, vertical, for an Instagram story.",
    tip: "Decide ratio first. Cropping afterwards loses detail.",
  },
  {
    term: "Negative Prompt",
    level: "Intermediate",
    aka: ["avoid", "exclude", "don't include", "without"],
    short: "Things you do not want in the image.",
    explain:
      "Some tools have a separate box for it; others understand 'without X' in the sentence. Phrase it as what to exclude, not a story.",
    example: "No text, no watermark, no extra fingers, no blurry background.",
    avoid: "Writing 'do not show a dog' in a positive prompt; some models may draw a dog anyway.",
  },
  {
    term: "Seed",
    level: "Advanced",
    aka: ["random number", "repeat result", "reproducible"],
    short: "A number that fixes the 'randomness' so you can reproduce an image.",
    explain:
      "Same prompt + same seed + same settings = (nearly) the same image. Keep the seed when you tweak a prompt to see the effect of just that change.",
    example: "Use seed 42421. Change only the lighting to sunset.",
  },
  {
    term: "Reference Image / Image-to-Image",
    level: "Intermediate",
    aka: ["img2img", "upload a photo", "based on this image", "style reference", "sref"],
    short: "Giving the AI a picture to follow.",
    explain:
      "Tell the AI what to take from the reference: composition, colours, style, face, pose or product. Without that, it may copy randomly.",
    example: "Use the attached photo for pose and composition only. Change the style to watercolor and the season to winter.",
    tip: "The stronger you want the copy, the higher the 'image strength/influence' setting.",
  },
  {
    term: "Inpainting (Edit a Region)",
    level: "Intermediate",
    aka: ["edit part of image", "mask", "replace object", "remove object", "generative fill"],
    short: "Change only a selected part of an image.",
    explain:
      "Mark the area (mask) or point to it in words, then describe what should appear there. Everything else stays untouched.",
    example: "Replace the red car with a vintage blue bicycle. Keep lighting, shadows and everything else unchanged.",
    tip: "Always say 'keep everything else the same'.",
  },
  {
    term: "Outpainting (Extend)",
    level: "Intermediate",
    aka: ["extend image", "uncrop", "zoom out", "expand canvas"],
    short: "Grow the picture beyond its original borders.",
    explain:
      "The AI imagines what exists outside the frame. Describe what should be there so it matches.",
    example: "Extend the image to the left and right to make it 16:9, continuing the beach and sky.",
  },
  {
    term: "Upscale",
    level: "Beginner",
    aka: ["increase resolution", "enhance", "4K", "sharpen", "HD"],
    short: "Increase the size and detail of an image.",
    explain:
      "AI upscalers add plausible detail. Use for print, big screens or fixing small low-quality pictures.",
    example: "Upscale 4x. Preserve faces and text exactly, don't change colours.",
  },
  {
    term: "Variations",
    level: "Beginner",
    aka: ["more like this", "alternatives", "remix", "re-roll"],
    short: "New images similar to a chosen one.",
    explain:
      "Pick the best result and ask for variations rather than starting from zero. Say how different they may be (subtle or strong).",
    example: "Give me 4 subtle variations of this logo: same layout, different colour palettes.",
  },
  {
    term: "Consistent Character",
    level: "Advanced",
    aka: ["same face", "same character", "character reference", "cref", "storybook"],
    short: "Keeping the same person/character across images.",
    explain:
      "Use a character reference image or a detailed fixed description. Repeat unique features every time (hair, clothes, scars).",
    example: "Same character as the reference: short red hair, round glasses, green scarf. New scene: reading in a library.",
  },
  {
    term: "Text in Image",
    level: "Intermediate",
    aka: ["typography", "logo text", "poster text", "write words"],
    short: "Asking for readable words inside the picture.",
    explain:
      "Put the exact text in quotes, state font style and placement. Keep it short; long text often has typos.",
    example: "A neon sign that says 'OPEN LATE' in bold sans-serif letters above a diner door.",
    tip: "For perfect text, generate the image without text and add it in a design tool.",
  },
  {
    term: "Background Removal / Replace",
    level: "Beginner",
    aka: ["transparent background", "cut out", "remove background", "product photo"],
    short: "Isolate the subject and change what's behind it.",
    explain:
      "Great for product photos. State the new background and the lighting so the subject blends in.",
    example: "Remove the background from this sneaker photo and place it on a clean light-grey studio backdrop with a soft shadow.",
  },
  {
    term: "Photorealistic vs. Illustration",
    level: "Beginner",
    aka: ["realistic", "real photo", "cartoon", "3D", "flat design"],
    short: "Whether it should look like a camera photo or a drawing.",
    explain:
      "State it clearly. Photorealism needs camera/lighting terms; illustration needs medium and line/colour terms.",
    example: "Photorealistic editorial photo, natural skin texture, shot on a 35mm film camera.",
  },
  {
    term: "Prompt Weight / Emphasis",
    level: "Advanced",
    aka: ["(word:1.3)", "::2", "stronger", "more of", "less of"],
    short: "Telling the tool which words matter more.",
    explain:
      "Some tools support syntax like (red scarf:1.4) or 'red scarf::2'. Others just respond to plain emphasis like 'prominent', 'tiny', 'subtle'.",
    example: "A prominent red scarf, subtle background, tiny birds in the distance.",
  },
];

export const video: RawTerm[] = [
  {
    term: "Text-to-Video",
    level: "Beginner",
    aka: ["T2V", "generate a clip", "make a video from text"],
    short: "Creating a short video from a written description.",
    explain:
      "Describe the subject, action, setting and camera in one flowing paragraph. Current clips are short (a few to ~15 seconds), so describe a single moment, not a whole story.",
    example: "A red fox trots through fresh snow at dawn, breath visible in the cold air. Slow tracking shot, soft sunrise light.",
    tip: "One shot = one action. Make many clips and edit them together.",
  },
  {
    term: "Image-to-Video",
    level: "Beginner",
    aka: ["I2V", "animate this image", "bring photo to life"],
    short: "Animating a still image.",
    explain:
      "The image fixes how things look, so the prompt should only describe the motion and camera.",
    example: "Animate this photo: the girl turns and smiles, hair moves in the wind, camera slowly pushes in.",
    avoid: "Re-describing what is already visible in the image. Describe only the change.",
  },
  {
    term: "Camera Movement",
    level: "Intermediate",
    aka: ["pan", "tilt", "dolly", "tracking shot", "zoom", "orbit", "crane", "handheld", "static"],
    short: "How the virtual camera moves.",
    explain:
      "Pan = turn left/right. Tilt = up/down. Dolly = move forward/back. Tracking = follow the subject. Orbit = circle around. Static = locked off. Handheld = natural shake.",
    example: "Slow dolly-in on the chef's face, then static. No handheld shake.",
  },
  {
    term: "Shot Size & Angle",
    level: "Intermediate",
    aka: ["close-up", "wide shot", "establishing shot", "over-the-shoulder", "POV", "drone shot"],
    short: "Film language for framing a shot.",
    explain:
      "Establishing shots set place, close-ups show emotion, over-the-shoulder suits dialogue, aerial/drone shows scale.",
    example: "Aerial drone shot rising over a misty mountain village, then cut to an extreme close-up of a door handle.",
  },
  {
    term: "Motion Intensity",
    level: "Intermediate",
    aka: ["motion strength", "movement amount", "slow motion", "subtle movement"],
    short: "How much things move.",
    explain:
      "High motion can cause distortions. For realistic results use subtle motion, slow movement and few moving parts.",
    example: "Subtle movement only: leaves sway slightly, steam rises from the cup. Camera locked.",
  },
  {
    term: "Duration & Frame Rate",
    level: "Intermediate",
    aka: ["length", "seconds", "fps", "24fps", "60fps", "slow-mo"],
    short: "How long the clip is and how smooth it looks.",
    explain:
      "24 fps feels cinematic; 30/60 fps feels like TV/gameplay. Shorter clips are usually more stable and consistent.",
    example: "5 seconds, 24 fps, cinematic motion.",
  },
  {
    term: "Start & End Frame",
    level: "Advanced",
    aka: ["first frame", "last frame", "keyframes", "transition", "morph"],
    short: "Providing the first (and last) picture so the AI fills the in-between.",
    explain:
      "Gives more control over the result: where the clip starts and where it must land. Great for transitions and morphs.",
    example: "Start frame: empty beach at sunrise. End frame: the same beach at sunset. Smooth time-lapse.",
  },
  {
    term: "Temporal Consistency",
    level: "Advanced",
    aka: ["flicker", "morphing", "stable character", "consistency"],
    short: "Objects and faces staying the same from frame to frame.",
    explain:
      "Inconsistency shows up as flickering, melting faces or changing clothes. Reduce it with simple actions, one subject, a fixed outfit description and shorter clips.",
    example: "One person, same navy jacket throughout, simple walking motion, no crowd.",
  },
  {
    term: "Storyboard / Shot List",
    level: "Intermediate",
    aka: ["scene plan", "script", "scenes", "sequence"],
    short: "A planned list of shots that make a full video.",
    explain:
      "Use a text AI to plan scenes first: shot, action, camera, duration. Then generate each as a clip.",
    example: "Write a 6-shot storyboard for a 30-second coffee ad. For each shot list: visual, camera, duration, voice-over line.",
  },
  {
    term: "B-roll",
    level: "Intermediate",
    aka: ["cutaway", "filler footage", "supporting footage"],
    short: "Supporting footage that covers narration or cuts.",
    explain:
      "Ask for several short, generic scenes that match your story: hands typing, city traffic, coffee pour.",
    example: "Generate B-roll: a close-up of hands typing on a laptop, shallow depth of field, soft office light, 4 seconds.",
  },
  {
    term: "Lip-sync & Dubbing",
    level: "Advanced",
    aka: ["talking avatar", "speaking character", "voiceover sync", "AI presenter"],
    short: "Matching mouth movements to speech.",
    explain:
      "Provide a clear face image or clip and an audio track or script. Frontal faces with minimal head turns work best.",
    example: "Make this portrait speak the attached audio. Keep head mostly still, natural blinking.",
    avoid: "Using a real person's face or voice without their permission.",
  },
];

export const audio: RawTerm[] = [
  {
    term: "Text-to-Speech (TTS)",
    level: "Beginner",
    aka: ["read aloud", "voiceover", "narration", "speech synthesis"],
    short: "Turn text into a spoken voice.",
    explain:
      "Choose a voice, language, speed and emotion. Punctuation controls pauses: commas, dashes and line breaks.",
    example: "Read this in a calm, warm female voice, slightly slow, with short pauses between sentences.",
    tip: "Write numbers and abbreviations how they should be spoken ('twenty twenty-six').",
  },
  {
    term: "Speech-to-Text (Transcription)",
    level: "Beginner",
    aka: ["STT", "transcribe", "captions", "subtitles", "dictation"],
    short: "Convert spoken audio into text.",
    explain:
      "Say the language, whether you want timestamps, and how to treat filler words. Provide uncommon names beforehand.",
    example: "Transcribe this audio in English. Remove 'um' and 'uh', add timestamps every 30 seconds, and spell: Kubernetes, Aditi.",
  },
  {
    term: "Speaker Diarization",
    level: "Advanced",
    aka: ["who said what", "speaker labels", "meeting transcript", "multiple speakers"],
    short: "Labelling which speaker said each sentence.",
    explain:
      "Useful for interviews and meetings. Tell the AI how many speakers there are and their names.",
    example: "Transcribe with speaker labels. There are 3 speakers: Host, Dina, Marco.",
  },
  {
    term: "Voice Style & Prosody",
    level: "Intermediate",
    aka: ["emotion", "pace", "pitch", "emphasis", "whisper", "excited"],
    short: "How the voice sounds: pace, pitch, emotion, emphasis.",
    explain:
      "Describe the delivery like directing an actor. Mark words to stress with caps or italics if the tool supports it.",
    example: "Friendly podcast host, upbeat but not shouting, speed 1.05x, emphasize 'free' and 'today'.",
  },
  {
    term: "Voice Cloning",
    level: "Advanced",
    aka: ["custom voice", "my voice", "voice clone", "instant clone"],
    short: "Creating a synthetic voice from a recording.",
    explain:
      "Needs clean audio of the speaker, with their consent. Legal and ethical rules are strict: never clone someone without permission.",
    example: "Create a voice model from my own 2-minute clean recording, to narrate my audiobook.",
    avoid: "Cloning a coworker, celebrity or relative without explicit consent.",
  },
  {
    term: "Text-to-Music",
    level: "Beginner",
    aka: ["generate a song", "make music", "AI song", "soundtrack"],
    short: "Generating music from a description.",
    explain:
      "Describe genre, mood, instruments, tempo and use-case. The more concrete, the fewer surprises.",
    example: "Lo-fi hip hop, 80 BPM, mellow Rhodes piano, vinyl crackle, soft drums, relaxed study mood. Instrumental.",
  },
  {
    term: "Genre, BPM & Key",
    level: "Intermediate",
    aka: ["tempo", "beats per minute", "musical key", "style tags"],
    short: "Music-technical words the AI understands.",
    explain:
      "BPM = speed (60 slow, 120 dance, 170 drum & bass). Key (A minor) affects feeling: minor = sad/tense, major = bright.",
    example: "Synthwave, 110 BPM, A minor, analog synth arpeggios and gated reverb drums.",
  },
  {
    term: "Lyrics & Song Structure",
    level: "Intermediate",
    aka: ["[Verse]", "[Chorus]", "[Bridge]", "song tags", "hook"],
    short: "Writing words and arranging sections of a song.",
    explain:
      "Many music AIs read bracket tags like [Verse], [Chorus], [Bridge], [Outro]. Provide rhymes or let the AI write, then edit.",
    example: "[Verse 1] City lights and midnight rain...\n[Chorus] We keep on running, never looking back...\n[Bridge] ...",
  },
  {
    term: "Instrumental",
    level: "Beginner",
    aka: ["no vocals", "background music", "royalty free style"],
    short: "Music without singing.",
    explain:
      "Say it explicitly, otherwise the AI may add vocals. Useful for video backgrounds and focus music.",
    example: "Instrumental only, no vocals. Warm acoustic guitar and light percussion for a travel vlog.",
  },
  {
    term: "Sound Effects (SFX)",
    level: "Intermediate",
    aka: ["foley", "ambient sound", "noise", "audio effects"],
    short: "Generated non-speech sounds.",
    explain:
      "Describe the source, material, distance and space: 'heavy wooden door creaking in an empty hall'.",
    example: "Rain on a tin roof, distant thunder, no music. Loop-friendly, 20 seconds.",
  },
  {
    term: "Stem Separation",
    level: "Advanced",
    aka: ["isolate vocals", "remove vocals", "karaoke", "split tracks", "acapella"],
    short: "Splitting a song into vocals, drums, bass and others.",
    explain:
      "Used for remixing, karaoke and practice. Tell the tool which stems you want.",
    example: "Separate this track into vocals, drums, bass and other. Export each as WAV.",
  },
  {
    term: "Audio Cleanup",
    level: "Intermediate",
    aka: ["noise reduction", "enhance speech", "remove echo", "normalize volume"],
    short: "Improve the quality of recorded speech.",
    explain:
      "AI can remove noise, echo and balance volume. Mention what the problem is so it targets it.",
    example: "Remove background fan noise and echo from this interview. Keep the voice natural, normalize to -16 LUFS.",
  },
];
