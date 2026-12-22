// ============================================================
//  Edit this file to update the homepage. No build step needed.
//  Items marked TODO need your input (see README.md checklist).
// ============================================================

window.SITE = {
  name: "Junhong Lee",
  nameLocal: "이준홍",
  role: "M.S. Student, Computer Vision Lab, POSTECH",
  advisor: { name: "Minsu Cho", url: "https://cvlab.postech.ac.kr/~mcho/" },
  photo: "assets/img/profile.jpg",   // TODO: currently the GitHub avatar; replace with your photo
  email: "triplepoint [at] postech.ac.kr",
  links: [
    { label: "Email",   url: "mailto:triplepoint@postech.ac.kr" },
    { label: "GitHub",  url: "https://github.com/Junhong38" },
    { label: "Scholar", url: "https://scholar.google.com/citations?user=2Ed4ZEEAAAAJ&hl=en" },
    { label: "CV",      url: "#" },   // TODO: put cv.pdf in assets/ and set "assets/cv.pdf"
  ],

  // Short bio. HTML is allowed.
  bio: [
    `I am an M.S. student in the <a href="https://cvlab.postech.ac.kr/">Computer Vision Lab</a>,
     Department of Computer Science and Engineering at POSTECH,
     advised by Prof. <a href="https://cvlab.postech.ac.kr/~mcho/">Minsu Cho</a>.
     I received my B.S. in Convergence IT Engineering from POSTECH.`,
    `My research is about <b>understanding and creating 3D objects</b>: how a shape is built
     (<i>generation</i>), how its parts fit together (<i>assembly</i>), what structure it hides
     (<i>symmetry</i>), and where it sits in the world (<i>6D pose</i>).
     I am especially interested in methods that work on <b>unseen objects</b>
     without CAD models or per-object training.`,
  ],
  interests: ["3D Vision", "Generative 3D", "Point Cloud Registration", "Shape Assembly", "Symmetry", "6D Object Pose"],

  // Newest first. date: "YYYY.MM"
  news: [
    { date: "2026.12", text: `Project page and code of <b>Model-Free 6D Pose Estimation via 3D Registration with Distance-Color Fields</b> are out. arXiv version coming soon.` },
    { date: "2025.10", text: `Presented <b>Combinative Matching for Geometric Shape Assembly</b> at ICCV 2025 in Honolulu as a <b>Highlight</b> paper.` },
    { date: "2025.06", text: `<b>Combinative Matching for Geometric Shape Assembly</b> accepted to ICCV 2025 (Highlight).` }, // TODO: verify month
    { date: "2025.06", text: `Presented <b>Harnessing the Power of Training-Free Techniques in Text-to-2D Generation for Text-to-3D Generation via Score Distillation Sampling</b> at the <a href="https://ai-for-content-creation.github.io/2025/">AI for Content Creation (AI4CC) Workshop</a>, CVPR 2025 in Nashville.` },
    { date: "2025.05", text: `<b>Harnessing the Power of Training-Free Techniques in Text-to-2D Generation for Text-to-3D Generation via Score Distillation Sampling</b> is on <a href="https://arxiv.org/abs/2505.19868">arXiv</a>.` },
    { date: "2025.03", text: `Started my M.S. at the Computer Vision Lab, POSTECH.` },
  ],

  // Research themes, shown as cards. `tag` links cards to publications.
  themes: [
    { tag: "pose",     icon: "pose",     title: "Model-free 6D Pose Estimation",
      text: "Recovering the pose of an object never seen in training, from a single RGB-D reference view, by reconstructing it in 3D and registering the query to it." },
    { tag: "assembly", icon: "assembly", title: "3D Shape Assembly",
      text: "Putting fractured or decomposed parts back together by matching their mating surfaces, with equivariant features and robust registration." },
    { tag: "symmetry", icon: "symmetry", title: "Symmetry",
      text: "Detecting reflection and rotation symmetry in 3D shapes, and handling the pose ambiguity symmetry creates." },
    { tag: "gen",      icon: "gen",      title: "Text-to-3D Generation",
      text: "Lifting 2D diffusion priors to 3D with score distillation, and making text-to-2D tricks such as CFG and FreeU work for 3D." },
  ],

  // Publications. Newest first.
  //   tags: theme tags above   |  highlight: true → tinted background
  //   media: image (or .mp4 for looping video); mediaHover: shown on hover (optional)
  //   authors: mark equal contribution with * right after the name, e.g. "A*, B*, C"
  publications: [
    {
      title: "Model-Free 6D Pose Estimation via 3D Registration with Distance-Color Fields",
      authors: "Ahyun Seo*, Junhong Lee*, Jongwoo Lim, Minsu Cho",
      venue: "Preprint", year: "2026",
      tags: ["pose"], highlight: true,
      media: "assets/img/pose_thumb.jpg", mediaHover: "assets/img/pose_pipeline.jpg",
      tldr: "Reconstruct a complete 3D mesh from one reference RGB-D view, then register the query to it directly in 3D, with distance-color fields used as lookup tables to verify every pose hypothesis without rendering. Highest mean AR over six benchmarks.",
      bibtex: `@article{seo2026modelfree,
  title   = {Model-Free 6D Pose Estimation via 3D Registration with Distance-Color Fields},
  author  = {Seo, Ahyun and Lee, Junhong and Lim, Jongwoo and Cho, Minsu},
  journal = {arXiv preprint},
  year    = {2026}
}`,
      links: [
        { label: "Project", url: "https://junhong38.github.io/DCF-SAC-page/" },
        { label: "Code", url: "https://github.com/Junhong38/Model-Free-6D-Pose-Estimation-via-3D-Registration-with-Distance-Color-Fields" },
        // { label: "arXiv", url: "" },   // TODO: add when the arXiv version is up
      ],
    },
    {
      title: "Combinative Matching for Geometric Shape Assembly",
      authors: "Nahyuk Lee*, Juhong Min*, Junhong Lee, Chunghyun Park, Minsu Cho",
      venue: "ICCV", year: "2025", award: "Highlight",
      tags: ["assembly"], highlight: true,
      media: "assets/img/cmnet_thumb.jpg", mediaHover: "assets/img/cmnet_concept.jpg",
      tldr: "Mating surfaces have the same shape but opposite occupancy. CMNet matches both, after aligning local orientations, and assembles fractured objects more reliably than prior matching methods.",
      doi: "10.1109/ICCV51701.2025.00890", pages: "9540--9549",
      links: [
        { label: "Paper", url: "https://openaccess.thecvf.com/content/ICCV2025/html/Lee_Combinative_Matching_for_Geometric_Shape_Assembly_ICCV_2025_paper.html" },
        { label: "arXiv", url: "https://arxiv.org/abs/2508.09780" },
        { label: "IEEE", url: "https://ieeexplore.ieee.org/document/11445736" },
        { label: "Project", url: "https://nahyuklee.github.io/cmnet" },
        { label: "Code", url: "https://github.com/NahyukLEE/cmnet" },
      ],
    },
    {
      title: "Harnessing the Power of Training-Free Techniques in Text-to-2D Generation for Text-to-3D Generation via Score Distillation Sampling",
      authors: "Junhong Lee, Seungwook Kim, Minsu Cho",
      venue: "CVPR Workshop on AI for Content Creation (AI4CC)", badge: "CVPRW 25", year: "2025",
      tags: ["gen"],
      media: "assets/img/t23d_thumb.jpg", mediaHover: "assets/img/t23d_fig2.jpg",
      tldr: "CFG scale trades object size against surface smoothness; FreeU trades texture detail against geometric errors. Scaling them dynamically over timesteps gets the best of both in SDS-based text-to-3D.",
      bibtex: `@inproceedings{lee2025harnessing,
  title     = {Harnessing the Power of Training-Free Techniques in Text-to-2D Generation for Text-to-3D Generation via Score Distillation Sampling},
  author    = {Lee, Junhong and Kim, Seungwook and Cho, Minsu},
  booktitle = {CVPR Workshop on AI for Content Creation (AI4CC)},
  year      = {2025}
}`,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2505.19868" },
        { label: "PDF", url: "https://arxiv.org/pdf/2505.19868" },
        { label: "Workshop", url: "https://ai-for-content-creation.github.io/2025/" },
      ],
    },
  ],

  education: [
    { period: "2025 – present", title: "M.S. in Computer Science and Engineering", place: "POSTECH · Computer Vision Lab (Advisor: Prof. Minsu Cho)" },
    { period: "2020 – 2025",    title: "B.S. in Convergence IT Engineering", place: "POSTECH" },
  ],
  experience: [
    // { period: "2025.06 – 2025.08", title: "Research Intern", place: "Company" },
  ],
  service: [
    // "Reviewer: CVPR, ICCV, ECCV, NeurIPS",
  ],
  awards: [
    // { date: "2024", text: "..." },
  ],
};
