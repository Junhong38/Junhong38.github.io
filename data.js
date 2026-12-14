// ============================================================
//  Edit this file to update the homepage. No build step needed.
//  Items marked TODO need your input (see README.md checklist).
// ============================================================

window.SITE = {
  name: "Junhong Lee",
  nameLocal: "이준홍",               // TODO: verify Korean name spelling
  role: "Ph.D. Student, Computer Vision Lab, POSTECH",
  advisor: { name: "Minsu Cho", url: "https://cvlab.postech.ac.kr/~mcho/" },
  photo: "assets/img/profile.jpg",   // currently your GitHub avatar; TODO: replace with a real photo if you like
  email: "triplepoint [at] postech.ac.kr",
  links: [
    { label: "Email",   url: "mailto:triplepoint@postech.ac.kr" },
    { label: "GitHub",  url: "https://github.com/Junhong38" },
    { label: "Scholar", url: "#" },   // TODO: Google Scholar URL (hidden while "#")
    { label: "CV",      url: "#" },   // TODO: put cv.pdf in assets/ and set "assets/cv.pdf"
  ],

  // Short bio. HTML is allowed.
  bio: [
    `I am a Ph.D. student in the <a href="https://cvlab.postech.ac.kr/">Computer Vision Lab</a> at POSTECH,
     advised by Prof. <a href="https://cvlab.postech.ac.kr/~mcho/">Minsu Cho</a>.`,
    `My research is about <b>understanding and creating 3D objects</b>: how a shape is built
     (<i>generation</i>), how its parts fit together (<i>assembly</i>), what structure it hides
     (<i>symmetry</i>), and where it sits in the world (<i>6D pose</i>).
     I am especially interested in methods that work on <b>unseen objects</b>
     without CAD models or per-object training.`,
  ],
  interests: ["3D Vision", "Generative 3D", "Point Cloud Registration", "Shape Assembly", "Symmetry", "6D Object Pose"],

  // Newest first. date: "YYYY.MM"
  news: [
    { date: "2026.12", text: `Code of <b>DCF-SAC</b> (model-free 6D pose estimation) is out on <a href="https://github.com/Junhong38/Model-Free-6D-Pose-Estimation-via-3D-Registration-with-Distance-Color-Fields">GitHub</a>.` },
    { date: "2025.10", text: `Presented <b>CMNet</b> at ICCV 2025 in Honolulu as a <b>Highlight</b> paper.` },
    { date: "2025.06", text: `<b>Combinative Matching for Geometric Shape Assembly</b> accepted to ICCV 2025 (Highlight).` }, // TODO: verify month
    { date: "2025.05", text: `Our study of training-free techniques for text-to-3D score distillation is on <a href="https://arxiv.org/abs/2505.19868">arXiv</a>.` },
  ],

  // Research themes, shown as cards. `tag` links cards to publications.
  themes: [
    { tag: "pose",     icon: "pose",     title: "Model-free 6D Pose Estimation",
      text: "Recovering the pose of an object never seen in training, from a single RGB-D reference view, by reconstructing it in 3D and registering the query to it." },
    { tag: "assembly", icon: "assembly", title: "3D Shape Assembly",
      text: "Putting fractured or decomposed parts back together by matching their mating surfaces, with equivariant features and robust registration." },
    { tag: "symmetry", icon: "symmetry", title: "Symmetry",
      text: "Detecting reflection and rotation symmetry in 3D shapes, and handling the pose ambiguity symmetry creates.", note: "Ongoing" },
    { tag: "gen",      icon: "gen",      title: "Text-to-3D Generation",
      text: "Lifting 2D diffusion priors to 3D with score distillation, and making text-to-2D tricks such as CFG and FreeU work for 3D." },
  ],

  // Publications. Newest first.
  //   tags: theme tags above   |  highlight: true → tinted background
  //   media: image (or .mp4 for looping video); mediaHover: shown on hover (optional)
  //   me: your name as written in the author list (gets bolded)
  me: "Junhong Lee",
  publications: [
    {
      title: "Model-Free 6D Pose Estimation via 3D Registration with Distance-Color Fields",
      authors: "Ahyun Seo, Junhong Lee, Jongwoo Lim, Minsu Cho",
      venue: "Under review", year: "2026",
      tags: ["pose"], highlight: true,
      media: "assets/img/pose_thumb.jpg", mediaHover: "assets/img/pose_pipeline.jpg",
      tldr: "Reconstruct a complete textured mesh from one reference RGB-D view, then register the query to it with distance-color fields used as lookup tables. State of the art on six benchmarks (76.9 mean BOP AR, 324 ms per query).",
      links: [
        { label: "Project", url: "projects/dcf-sac/" },
        { label: "Code", url: "https://github.com/Junhong38/Model-Free-6D-Pose-Estimation-via-3D-Registration-with-Distance-Color-Fields" },
        // { label: "arXiv", url: "" },   // TODO when public
      ],
    },
    {
      title: "Combinative Matching for Geometric Shape Assembly",
      authors: "Nahyuk Lee, Juhong Min, Junhong Lee, Chunghyun Park, Minsu Cho",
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
      venue: "arXiv", year: "2025",
      tags: ["gen"],
      media: "assets/img/t23d_thumb.jpg", mediaHover: "assets/img/t23d_fig2.jpg",
      tldr: "CFG scale trades object size against surface smoothness; FreeU trades texture detail against geometric errors. Scaling them dynamically over timesteps gets the best of both in SDS-based text-to-3D.",
      bibtex: `@article{lee2025harnessing,
  title   = {Harnessing the Power of Training-Free Techniques in Text-to-2D Generation for Text-to-3D Generation via Score Distillation Sampling},
  author  = {Lee, Junhong and Kim, Seungwook and Cho, Minsu},
  journal = {arXiv preprint arXiv:2505.19868},
  year    = {2025}
}`,
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2505.19868" },
        { label: "PDF", url: "https://arxiv.org/pdf/2505.19868" },
      ],
    },
  ],

  education: [
    { period: "20xx – present", title: "Ph.D. (integrated M.S./Ph.D.?) in Computer Science and Engineering", place: "POSTECH" }, // TODO
    { period: "20xx – 20xx",    title: "B.S. in TODO", place: "TODO" },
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
