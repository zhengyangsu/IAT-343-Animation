/* Edit this file to update page copy, labels, and image paths. */
window.PROJECT_CONTENT = {
  project: {
    title: "Project Description",
    synopsis: "During a high-stakes data-center heist, a quick-witted hacker and a brawling partner battle waves of hostile security droids to steal vital intel. Just as victory seems assured, a stray blast vaporizes their prize.",
    characters: ["Voxer", "Linax", "Irebot", "Sentrybot"],
    team: ["Wendy", "Kohei", "Leon", "William", "Vu"],
    teamName: "Team Dream / Team 09"
  },
  pages: [
    {
      id: "home", figmaNode: "92:2", label: "Home", title: "Robot Heist", kind: "blog",
      hero: {
        title: "Robot Heist",
        tagline: "One hacker. One brawler. One very bad day",
        panels: [
          { src: "assets/comic/hero-voxer-main.webp", alt: "Voxer, a heavy red and white robot, stands in a dark blue station corridor with glowing ceiling lights.", caption: "Voxer // Heavy", sfx: "● REC", main: true },
          { src: "assets/comic/hero-irebot.webp", alt: "Irebot, a dark navy angular robot, lunges through a cyan-lit hallway.", caption: "Irebot // Hostile", sfx: "" },
          { src: "assets/comic/hero-faceoff.webp", alt: "Voxer and Irebot face off in front of a glowing window.", caption: "Contact", sfx: "ALERT" }
        ]
      }
    },
    {
      id: "script", figmaNode: "759:5", label: "Script", title: "Script", kind: "script",
      paragraphs: [
        "In a futuristic world where self-aware robots have become the dominant species, robot friends Linax, the quick-witted and snarky hacker, and Voxer, the brawler and Linax’s protector, team up to break into a secure facility and steal the precious data within. Their unique skills help them achieve more than they could alone.",
        "The story opens in media res, as operatives Linax and Voxer sprint down a narrow data-facility corridor under heavy enemy fire. Cornered at the central control terminal, Linax links directly to the mainframe to decrypt and extract the critical intel while Voxer buys him time.",
        "Surrounded by armed Sentrybots demanding their surrender, Voxer launches into close-quarters combat, tearing through the drone security squad while Linax navigates a high-pressure firewall breach. Just as Voxer clears the field, Irebot, a towering heavy enforcer, corners him. The two clash in a brutal brawl, culminating in Voxer knocking the brute down with an uppercut.",
        "In a desperate final move, Irebot charges its energy cannon toward Linax’s terminal. Voxer grapples to deflect the barrel just as Linax triumphs, holding the freshly extracted data disk aloft in celebration. The stray blast misses Linax but obliterates the disk, making their struggle ultimately futile."
      ]
    },

    {
      id: "concepts", figmaNode: "759:18", label: "Char/Enviro Concepts", title: "Char/Enviro Concepts", kind: "concepts",
      concepts: [
        { title: "Floating Sentrybot", text: "Generic robot soldiers that exist to be beaten up by Voxer.", src: "assets/concepts/Floating_SentryBot.jpg", alt: "Concept sheet showing a white flying one-eyed drone and a red-and-white single-wheel sentrybot." },
        { title: "Voxer", text: "Heavy set robot proficient in hand-to-hand combat.", src: "assets/concepts/Voxer.jpg", alt: "Front view sketch of a broad-shouldered, gray bipedal robot with heavy armor." },
        { title: "Linax", text: "Nimble and youthful robot. The brain to Voxer’s brawn.", src: "assets/concepts/Linax.jpg", alt: "Sketch of a slim white robot with green panels, a small screen, and pointed ear-like antennae." },
        { title: "Irebot", text: "An intimidating and deadly fighter. A suitable match for Voxer.", src: "assets/concepts/Irebot.jpg", alt: "Sketch of a tall angular gray robot with a narrow red eye and blade-like armor." },
        { title: "Bipedal Sentrybot", text: "For this version, we imagined the setting would consist only of bipedal robots.", src: "assets/concepts/Bipedal_SentryBot.jpg", alt: "Sketch of a slender bipedal security robot with an orange face panel and long limbs." }
      ],
      precedents: {
        citation: "Pennacchioli, G. (Director). (2019, March 15). Blind Spot (Season 1, Episode 15) [TV series episode]. In Love, Death & Robots. Netflix. https://www.imdb.com/title/tt9788512/",
        images: [
          { src: "assets/references/MV5BMmFiYTk4ZWQtOGVjMC00M2JhLTg0MDQtMzgzZThlY2RjZTdiXkEyXkFqcGc@._V1_FMjpg_UX1920_.jpg", alt: "A blond, armored man with a cybernetic eye stands in a red-lit industrial room, backed by a large robot silhouette.", description: "A lone armored figure framed by the shadow of a much larger machine in a red-lit industrial space." },
          { src: "assets/references/MV5BNThhM2NjNjgtODc3MC00MTQzLWFlNjUtMzJmNTE1MmZhOWY2XkEyXkFqcGc@._V1_FMjpg_UX1920_.jpg", alt: "An orange cylindrical robot lies on the floor of a burning workshop while another robot stands in the background.", description: "A damaged orange robot in the foreground, with a second figure amid fire and wreckage." },
          { src: "assets/references/MV5BZTI1MjYxNWYtNjc2ZC00ODdiLWE3NzQtZWQ1NmE3Nzg3YzM3XkEyXkFqcGc@._V1_FMjpg_UX1773_.jpg", alt: "A blond armored fighter lunges forward and strikes a large dark robot against a blue night sky.", description: "A close-range action shot of an armored fighter attacking a larger robot." }
        ]
      }
    },

    {
      id: "development", figmaNode: null, label: "Development", title: "Development", kind: "development",
      images: [
        { title: "Character scale reference", text: "Scale reference comparing a human mannequin with the robot characters to check their proportions.", src: "assets/development/scale-reference.png", alt: "Front-view scale comparison of a human mannequin and three robot models." },
        { title: "Sentrybot design notes", text: "Early Sentrybot proportion and joint-design notes, including proposed changes to its torso, head, limbs, and antenna.", src: "assets/development/sentrybot-design-notes.png", alt: "Multiple Sentrybot views annotated with proportion and joint-design notes." },
        { title: "Voxer model WIP", text: "Early wireframe iteration of Voxer's heavy armored model in Maya.", src: "assets/development/voxer-model-wip.png", alt: "Wireframe view of a bulky armored robot model in a 3D modeling program." },
        { title: "Industrial machinery render", text: "Work-in-progress render of a cyan sci-fi machinery asset against a reference background.", src: "assets/development/control-console-render.png", alt: "Cyan industrial machinery asset rendered in front of a reference background." },
        { title: "Data-center environment WIP", text: "Wireframe work-in-progress of the data-center interior and floor layout.", src: "assets/development/server-room-render.png", alt: "Cyan data-center interior and floor layout shown in a 3D render." },
        { title: "Data-center hallway lighting", text: "Lighting and material pass for a dark corridor inside the data center.", src: "assets/development/data-center-hallway-render.jpg", alt: "Dark blue sci-fi corridor with illuminated ceiling panels and industrial walls." },
        { title: "Data-center room lighting", text: "Alternate interior render exploring brighter lighting and wall details.", src: "assets/development/data-center-room-render.jpg", alt: "Brightly lit sci-fi room with industrial wall panels and a large door." },
        { title: "Irebot blockout", text: "Early blockout of the Irebot.", src: "assets/development/sentrybot-model-wip.png", alt: "Gray low-poly angular robot model with large blade-like shoulder panels." },
        { title: "Irebot pose test #1", text: "Pose test exploring a dynamic reach for the Irebot.", src: "assets/development/irebot-pose-wip.png", alt: "Angular robot model in a dynamic pose with one arm reaching outward." },
        { title: "Irebot pose test #2", text: "Additional pose test refining the Irebot's silhouette and proportions.", src: "assets/development/irebot-model-wip.png", alt: "Angular robot model shown in a wide action pose from the side." },
        { title: "Bipedal Sentrybot blockout", text: "Early blockout of a bipedal Sentrybot, before final details and materials.", src: "assets/development/bipedal-sentrybot-blockout.webp", alt: "Untextured bipedal robot blockout shown in a 3D viewport." },
        { title: "Linux robot blockout", text: "Early blockout of a humanoid robot, testing its body and segmented limbs.", src: "assets/development/humanoid-robot-blockout.png", alt: "Untextured humanoid robot model with a screen-like torso and segmented limbs." },
        { title: "Corridor scene modeling", text: "Maya scene check placing the character model inside the data-center corridor.", src: "assets/development/corridor-modeling-wip.png", alt: "Wireframe character model placed in a detailed 3D data-center corridor." },
        { title: "Voxer Body WIP", text: "Work-in-progress close-up of early Voxer chest design, exploring panel shapes and accent colors.", src: "assets/development/robot-head-model-wip.webp", alt: "Close-up of a stylized teal robot head with dark panel lines and orange accents." }
      ]
    },

    {
      id: "storyboard", figmaNode: "48:117", label: "Pitched Storyboard", title: "Pitched Storyboard", kind: "storyboard",
      frames: [
        { src: "assets/storyboard/343Storyboardpg1.png", alt: "Robot Heist storyboard, page 1 of 5.", label: "Storyboard page 1" },
        { src: "assets/storyboard/343Storyboardpg2.png", alt: "Robot Heist storyboard, page 2 of 5.", label: "Storyboard page 2" },
        { src: "assets/storyboard/343Storyboardpg3.png", alt: "Robot Heist storyboard, page 3 of 5.", label: "Storyboard page 3" },
        { src: "assets/storyboard/343Storyboardpg4.png", alt: "Robot Heist storyboard, page 4 of 5.", label: "Storyboard page 4" },
        { src: "assets/storyboard/343Storyboardpg5.png", alt: "Robot Heist storyboard, page 5 of 5.", label: "Storyboard page 5" }
      ]
    },

    {
      id: "animatic", figmaNode: null, label: "Animatic", title: "Animatic", kind: "placeholder",
      note: "Animatic in progress. Add a video, sequence, or supporting notes when they’re ready.",
      showComingSoon: false,
      media: { src: "assets/storyboard/StoryBoard.png", alt: "Robot Heist pitched storyboard sheet with a sequence of animatic frames, camera notes, and action descriptions.", description: "Pitched storyboard sequence showing the heist, security-bot fights, and the final flash-drive mishap.", label: "Pitched Storyboard" },
      video: { title: "Storyboard Pitch", youtubeId: "S_lOCCfoRkY" }
    },
    {
      id: "renders", figmaNode: null, label: "Final", title: "Final", kind: "placeholder",
      note: "Final animation in progress. Add finished images or a video when they’re ready.",
      media: { src: "", alt: "", label: "Final preview" }
    }
  ]
};
