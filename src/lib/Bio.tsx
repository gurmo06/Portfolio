// /src/lib/Bio.tsx

export const name = "Gurmohit Singh";
export const title = "CS Student • Builder • Developer";
export const location = "Austin, TX";
export const email = "gurmo06@my.utexas.edu";
export const about = "I'm a computer science student at the University of Texas at Austin, passionate about building software that makes a difference. I enjoy projects that challenge me to learn new technologies; I'm especially interested in low-level systems applications and AI/ML, and I love tinkering with hardware too! When I'm not coding, I like to play games, read books, mess around with my car (I'd love to talk about cars as well!), and experiment with cooking.";

export const links =
[
  { label: "GitHub", href: "https://github.com/gurmo06" },
  { label: "Gitea", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo"},
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gurmo06" },
  { label: "Resume", href: "/resume/Gurmohit Singh - Technical Resume.pdf" },
];

export type ProjectLink =
{
  label: string;
  href: string | null;
};

export type Project =
{
  slug: string;
  name: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
  children?: Project[];
};

export type ProjectList =
{
  name: string;
  projects: Project[];
};


export const projectLists: ProjectList[] =
[
  {
    name: "AI & ML",
    projects:
    [
      {
        slug: "self-hosted-llm",
        name: "CVPilot: Self-Hosted AI Resume Assistant",
        description: "• Built a Discord-based resume assistant powered by locally hosted gpt-oss:20b, combining job postings, source resumes, and verified profile records to generate tailored LaTeX/PDF resumes.\n• Implemented SQLite job queues and shared chat/command context with optional compaction and automatic cache eviction.\n• Automated private GitHub workspaces and isolated PDF compilation in Docker, adding measured page-fit refinement, detailed job diagnostics, and reversible commits to main.",
        tech: ["Python", "SQLite", "Docker", "Ollama", "OpenClaw", "GitHub API", "Ubuntu Linux", "Self-hosting"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/CVPilot" },
          { label: "Discord Server", href: "https://discord.gg/tMMPgSbg6V" },
        ],
      },
      {
        slug: "aviation-damage-risk-predictor",
        name: "Aviation Damage Risk Predictor",
        description: "• A machine learning pipeline for predicting aircraft damage risk from 307K+ aviation incident records.\n• Uses engineered features from incident metadata, text, missingness patterns, and domain-specific risk signals.\n• Evaluated LightGBM models with cross-validation, threshold tuning, and ablation; achieved 0.939 ROC-AUC.",
        tech: ["Python", "NumPy", "pandas", "scikit-learn", "LightGBM", "Decision Trees", "Machine Learning"],
        links: [
          { label: "Notebook", href: "https://colab.research.google.com/drive/1jdd_HggDw_HUZuFoYnVRprFe_ipkBWaX" },
        ],
      },
      {
        slug: "pacman-ai-project-suite",
        name: "Pacman AI Project Suite",
        description: "• A suite of AI agents spanning five Pacman-based projects over search, planning, learning, inference, & classification.\n• Implemented graph and adversarial search, value iteration, Q-learning, Bayes net inference, and supervised classifiers.\n• Applied these algorithms to maze navigation, multi-agent decision-making, reinforcement learning, probabilistic reasoning, and digit/Pacman behavior classification.",
        tech: ["Python", "Git", "Reinforcement Learning", "Bayesian Networks", "Classification"],
        links: [],
        children:
        [
          {
            slug: "pacman-search",
            name: "Project 1 - Search",
            description: "• Implemented graph search agents for navigating Pacman mazes.\n• Used search-based planning to find paths through the maze.",
            tech: ["Python", "Git", "Search"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/Project-1-search" },
            ],
          },
          {
            slug: "pacman-multi-agent",
            name: "Project 2 - Multi-Agent Systems",
            description: "• Implemented adversarial search for Pacman in a multi-agent environment.\n• Planned actions while accounting for other agents' decisions.",
            tech: ["Python", "Git", "Adversarial Search"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/Project-2-multi-agent" },
            ],
          },
          {
            slug: "pacman-reinforcement-learning",
            name: "Project 3 - Reinforcement Learning",
            description: "• Implemented value iteration and Q-learning for sequential decision-making.\n• Applied reinforcement learning to learn policies for Pacman environments.",
            tech: ["Python", "Git", "Reinforcement Learning"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/Project-3-reinforcement-learning" },
            ],
          },
          {
            slug: "pacman-bayesian-networks",
            name: "Project 4 - Bayesian Networks",
            description: "• Implemented inference in Bayesian networks for probabilistic reasoning.\n• Applied inference to reasoning about uncertain states in Pacman environments.",
            tech: ["Python", "Git", "Bayesian Networks"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/Project-4-bayes-nets" },
            ],
          },
          {
            slug: "pacman-classification",
            name: "Project 5 - Classification",
            description: "• Implemented supervised classifiers for digit recognition and Pacman behavior classification.\n• Applied learned models to classify inputs from labeled examples.",
            tech: ["Python", "Git", "Classification"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/Project-5-classification" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Systems & Architecture",
    projects:
    [
      {
        slug: "computer-architecture-project-suite",
        name: "Computer Architecture Project Suite",
        description: "• Four projects exploring instruction execution, memory allocation, assembly programming, and processor design.\n• Built a command interpreter and memory allocator, and implemented AArch64 assembly routines.\n• Developed a five-stage processor emulator with pipeline hazard handling and a configurable data cache.",
        tech: ["C", "AArch64 Assembly", "Python", "GCC", "GNU Make", "Git", "Memory Allocation", "Cache Design"],
        links: [],
        children:
        [
          {
            slug: "command-interpreter",
            name: "Command Interpreter",
            description: "• Built a parser and interpreter in C for an assembly-like language supporting arithmetic, bitwise operations, comparisons, and memory access.\n• Implemented conditional branching and label resolution using a hash table to support loops and program control flow.\n• Added function calls and returns using a stack to preserve execution state and restore variables.",
            tech: ["C", "GCC", "GNU Make", "Git", "Language Interpretation", "Parsing"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/ci-lab-gurmo06" },
            ],
          },
          {
            slug: "dynamic-memory-allocator",
            name: "Dynamic Memory Allocator",
            description: "• Built a custom memory allocator in C with allocation and deallocation routines backed by six size-segregated free lists.\n• Implemented block splitting, adjacent free-block coalescing, and page-aligned heap expansion to reuse memory and manage fragmentation.\n• Developed a heap consistency checker to detect overlapping blocks, alignment violations, incorrect free-list ordering, and allocation-state errors.",
            tech: ["C", "GCC", "GNU Make", "Git", "Memory Allocation", "Heap Debugging"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/mm-lab-gurmo06" },
            ],
          },
          {
            slug: "arm-assembly-programming",
            name: "ARM Assembly Programming",
            description: "• Implemented six AArch64 assembly routines covering Hamming distance, bit-matrix transposition, structure comparison, string case conversion, tree depth, and Hamming-code decoding.\n• Used bit masks, shifts, and logical operations to manipulate packed data and implement single-bit error correction.\n• Implemented recursive tree traversal and nested function calls with explicit stack frames and register preservation.",
            tech: ["AArch64 Assembly", "Python", "GCC", "GNU Make", "Bit Manipulation", "Stack Management"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/ac-lab-gurmo06" },
            ],
          },
          {
            slug: "pipelined-processor-emulator",
            name: "Pipelined Processor Emulator",
            description: "• Implemented a five-stage ARM processor pipeline in C, covering instruction fetch, decode, execution, memory access, and register writeback.\n• Added register forwarding, pipeline stalls, and bubbles to handle data dependencies, load-use hazards, and branch mispredictions.\n• Built a configurable set-associative data cache with LRU replacement, dirty-block tracking, and cache-miss stalls integrated into pipeline execution.",
            tech: ["C", "AArch64 Assembly", "GCC", "GNU Make", "Git", "Pipeline Hazards", "Cache Design"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/se-lab-gurmo" },
            ],
          },
        ],
      },
      {
        slug: "operating-systems-project-suite",
        name: "Operating Systems Project Suite",
        description: "• Systems projects spanning a Unix shell and four stages of Pintos kernel development.\n• Built command execution and redirection, then implemented thread scheduling and user process support.\n• Extended Pintos with virtual memory, disk swapping, and a hierarchical file system.",
        tech: ["C", "Pintos", "POSIX System Calls", "Linux", "x86", "GCC", "GNU Make", "Git", "Virtual Memory", "File Systems"],
        links: [],
        children:
        [
          {
            slug: "unix-shell",
            name: "Unix Shell",
            description: "• Built a shell in C supporting interactive commands and script execution, with command parsing, configurable executable search paths, and built-in cd, exit, and path commands.\n• Implemented concurrent command execution using fork, execv, and waitpid, plus standard output and error redirection through dup2.",
            tech: ["C", "POSIX System Calls", "Linux", "GCC", "GNU Make", "Git", "Process Coordination", "File Descriptor Management"],
            links: [
              { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/shell" },
            ],
          },
          {
            slug: "pintos-operating-system",
            name: "Pintos Operating System",
            description: "• Implemented priority scheduling, nested priority donation, and timer-based thread sleeping, coordinating kernel threads with locks, semaphores, and condition variables.\n• Added user process execution and system calls with memory validation, then implemented demand paging, dynamic stack growth, page eviction, and disk swapping.\n• Extended the file system with dynamically growing files, direct and indirect block indexing, hierarchical directories, and synchronized access to shared file data.",
            tech: ["C", "Pintos", "x86", "GCC", "GNU Make", "Git", "Multithreading", "Virtual Memory", "File Systems"],
            links: [],
            children:
            [
              {
                slug: "pintos-threads",
                name: "Pintos 1 - Threads",
                description: "• Implemented priority scheduling, nested priority donation, and timer-based thread sleeping.\n• Coordinated kernel threads with locks, semaphores, and condition variables.",
                tech: ["C", "Pintos", "x86", "GCC", "GNU Make", "Git", "Multithreading"],
                links: [
                  { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/pintos-1-threads" },
                ],
              },
              {
                slug: "pintos-user-programs",
                name: "Pintos 2 - User Programs",
                description: "• Added user process execution and system calls to Pintos.\n• Validated user memory before accessing it from the kernel.",
                tech: ["C", "Pintos", "x86", "GCC", "GNU Make", "Git", "Process Management"],
                links: [
                  { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/pintos-2-userprog" },
                ],
              },
              {
                slug: "pintos-virtual-memory",
                name: "Pintos 3 - Virtual Memory",
                description: "• Implemented demand paging and dynamic stack growth for user processes.\n• Added page eviction and disk swapping to manage physical memory.",
                tech: ["C", "Pintos", "x86", "GCC", "GNU Make", "Git", "Virtual Memory"],
                links: [
                  { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/pintos-3-vm" },
                ],
              },
              {
                slug: "pintos-file-systems",
                name: "Pintos 4 - File Systems",
                description: "• Extended the file system with dynamically growing files, direct and indirect block indexing, and hierarchical directories.\n• Synchronized access to shared file data.",
                tech: ["C", "Pintos", "x86", "GCC", "GNU Make", "Git", "File Systems"],
                links: [
                  { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/pintos-4-filesys" },
                ],
              },
            ],
          },
        ],
      },
      {
        slug: "arm-visualizer",
        name: "ARM Visualizer",
        description: "• An online visualization of system components working together to form a simulated AArch64 system.\n• Models CPU registers, ALU operations, memory, and a five-stage instruction pipeline.\n• Features a web-based interface with step-by-step execution of ARM64 assembly instructions.",
        tech: ["TypeScript", "AArch64 Assembly", "React", "Tailwind CSS", "Node.js", "Vite", "Playwright", "Git", "Computer Architecture"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/ARM_Visualizer" },
          { label: "Live", href: "https://arm-visualizer.pages.dev/" },
        ],
      },
      {
        slug: "energy-efficient-graphics-api-benchmark",
        name: "Energy-Efficient Graphics API Benchmark",
        description: "• A GPU efficiency benchmark comparing Vulkan, Direct3D 12, and OpenGL across graphical workloads.\n• Collected FPS, benchmark scores, power, and thermal data across repeated trials.\n• Derived performance-per-watt metrics and found Vulkan delivered the strongest measured efficiency.",
        tech: ["Vulkan", "Direct3D 12", "OpenGL", "GPU-Z", "Research"],
        links: [
          { label: "Project Materials", href: "https://drive.google.com/drive/folders/100RdI8gwuy1POOvWJe_-mHTs1zqBgQvl" },
          { label: "Final Presentation", href: "https://docs.google.com/presentation/d/1KMgr8faMLR5ugqFHvBPF5oRsZ7OuxTzBNbnGVdhQQqg/edit?usp=sharing" },
        ],
      },
    ],
  },
  {
    name: "Quantum Computing",
    projects:
    [
      {
        slug: "quantum-optics-research",
        name: "Quantum Optics Research",
        description: "• Studied polarization, quantum state tomography, teleportation, and entanglement swapping through simulated experiments in the Virtual Quantum Optics Laboratory (VQOL).\n• Built Python analysis scripts to reconstruct density matrices, check physical validity, calculate state fidelities, and visualize measurement results.\n• Presented a Bell-CHSH simulation study using photon coincidence counts to estimate correlations and statistical uncertainty.",
        tech: ["Python", "NumPy", "pandas", "Matplotlib", "VQOL", "Quantum State Tomography", "Research"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/Quantum-Optics-Research" },
          { label: "Final Presentation", href: "https://docs.google.com/presentation/d/1VQfgdnCnXaquqAuGPdOxnp91c8-1cT3D1IGa4sb1UxA/edit?usp=sharing" },
        ],
      },
      {
        slug: "qards",
        name: "QARDS - THE Quantum Card Game",
        description: "• A digital card game with a unique twist involving quantum mechanics, available through CLI and GUI interfaces.\n• Incorporates superposition, entanglement, and constructive and destructive interference from a Grover diffusion operator.\n• Won 2nd at the UT IBM Qiskit Fall Fest Hackathon 2025!",
        tech: ["Python", "Qiskit", "PySide6", "Git", "Game Design"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/QARDS" },
        ],
      },
    ],
  },
  {
    name: "Games",
    projects:
    [
      {
        slug: "3d-physics-simulator",
        name: "3D Physics Simulator",
        description: "• Built an interactive 3D physics sandbox for exploring gravity, collisions, and attraction between objects.\n• Implemented customizable controls for sphere count, mass, elasticity, wind, gravity, and player push force with live readouts.\n• Built for TSA 2024; won 1st in regionals and placed in states.",
        tech: ["C#", "Unity 2022", "Unity Rigidbody Physics", "HDRP", "Cinemachine", "Game Design"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/3D-Physics-Simulator" },
        ],
      },
      {
        slug: "mac-switch-mods",
        name: "Mac Switch Mods",
        description: "• Nintendo Switch mods for Mac screen resolutions and aspect ratios, tested with the Astris Nintendo Switch emulator.\n• Used ARM assembly tooling to implement custom resolutions and 16:10 support.\n• Accepting mod requests at macswitchmods@gmail.com.",
        tech: ["AArch64 Assembly", "Astris Emulator", "Reverse Engineering"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/Mac-Switch-Mods" },
        ],
      },
      {
        slug: "2d-platformer",
        name: "2D Platformer (CS I K Final Project)",
        description: "• Built an interactive 2D platformer game with custom levels and mechanics.\n• Implemented player movement, jumping, collision detection, and a custom win condition.\n• Final project for my HS freshman CS I Honors class, where it all started.",
        tech: ["C#", "Unity 2020", "URP", "Game Design"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/Final-Project-CS-I-K-2D-Platformer" },
        ],
      },
    ],
  },
  {
    name: "Cloud & Infrastructure",
    projects:
    [
      {
        slug: "cloud-scheduler-simulator",
        name: "Cloud Scheduler Simulator",
        description: "• A cloud simulation project for modeling virtual machines, task scheduling, and distributed resource usage.\n• Evaluates workload execution across configurable cloud environments and allocation strategies (4 scheduling algorithms included).\n• Used to compare scheduling efficiency, resource utilization, and overall system performance.",
        tech: ["C++", "Git", "Cloud Simulation", "Task Scheduling"],
        links: [
          { label: "Source", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo/Project-1-Cloud-Sim" },
        ],
      },
      {
        slug: "self-hosted-gitea",
        name: "Self-Hosted Gitea Server",
        description: "• Deployed Gitea on a headless Ubuntu home server to host and manage Git repositories.\n• Configured SSH-based Git access and Tailscale connectivity for remote use.\n• Runs alongside Jellyfin, Home Assistant, Syncthing, Mosquitto, and other applications on the home server.",
        tech: ["Gitea", "Jellyfin", "Home Assistant", "Syncthing", "Mosquitto", "Ubuntu Linux", "SSH", "Tailscale", "Git", "Self-Hosting"],
        links: [
          { label: "Gitea Server", href: "https://gurmo-server.whydah-ruler.ts.net/gurmo" },
        ],
      },
    ],
  },
  {
    name: "Miscellaneous",
    projects:
    [
      {
        slug: "tau",
        name: "Tau",
        description: "• A simple Discord bot with various math functions.\n• Will be expanded with matrix calculations and calculus functions.\n• Currently offline (was previously hosted on Railway but trial ended).",
        tech: ["Python", "Discord API", "NumPy", "SymPy", "Railway", "Git"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/Tau_Python" },
        ],
      },
      {
        slug: "portfolio",
        name: "This Portfolio!",
        description: "• A personal portfolio website to showcase my projects and skills.\n• Features sections for about me, projects, and contact information.\n• Should be up if you're looking at it :)",
        tech: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js", "Git"],
        links: [
          { label: "Source", href: "https://github.com/gurmo06/Portfolio" },
          { label: "Live", href: "https://gurmo.vercel.app/" },
        ],
      },
    ],
  },
];

function flattenProject(project: Project): Project[]
{
  return [project, ...(project.children ?? []).flatMap(flattenProject)];
}

// Include nested projects so their existing URLs remain statically generated.
export const projects = projectLists.flatMap((list) => list.projects.flatMap(flattenProject));
