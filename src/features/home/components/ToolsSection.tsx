interface Tool {
  logo: string;
  name: string;
  desc: string;
}

const tools: Tool[] = [
  { logo: '/assets/images/logos/blender.svg', name: 'Blender', desc: '3D UI Design' },
  { logo: '/assets/images/logos/Excel.svg', name: 'Excel', desc: 'Data Analysis' },
  { logo: '/assets/images/logos/Kotlin.svg', name: 'Kotlin', desc: 'Android Development' },
  { logo: '/assets/images/logos/Laravel.svg', name: 'Laravel', desc: 'Back-End Development' },
  { logo: '/assets/images/logos/Vue.svg', name: 'Vue', desc: 'Front-End Development' },
  { logo: '/assets/images/logos/figma-logo.svg', name: 'Figma', desc: 'UI/UX Design' },
  { logo: '/assets/images/logos/flutter.svg', name: 'Flutter', desc: 'Mobile Development' },
  { logo: '/assets/images/logos/golang.svg', name: 'Golang', desc: 'Back-End Development' },
];

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a
      href="#"
      className="group w-fit h-fit p-[1px] rounded-full bg-transparent hover:[background:linear-gradient(135deg,#B05CB0,#FCB16B)] transition-all duration-300"
    >
      <div className="w-[300px] h-[100px] rounded-full p-[18px_24px] bg-[linear-gradient(180deg,#1E1E1E_0%,#121212_100%)] group-hover:bg-[#181818] transition-all duration-300 flex gap-4 items-center shrink-0">
        <div className="w-16 h-16 overflow-hidden flex shrink-0">
          <img src={tool.logo} className="w-full h-full object-contain" alt={tool.name} />
        </div>
        <div className="flex flex-col justify-center gap-1">
          <p className="font-bold text-lg">{tool.name}</p>
          <p className="font-semibold text-xs leading-[170%] text-belibang-grey">{tool.desc}</p>
        </div>
      </div>
    </a>
  );
}

function MarqueeRow({ direction }: { direction: 'left' | 'right' }) {
  const cls = direction === 'left' ? 'animate-slide' : 'animate-slide-r';
  return (
    <div className="group/slider flex flex-nowrap w-max items-center hover:[&_.animate-slide]:pause-anim hover:[&_.animate-slide-r]:pause-anim">
      {[0, 1].map((i) => (
        <div key={i} className={`${cls} flex gap-5 pl-5 items-center flex-nowrap`}>
          {tools.map((t) => (
            <ToolCard key={`${i}-${t.name}`} tool={t} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function ToolsSection() {
  return (
    <section className="mb-[102px] flex flex-col gap-8">
      <div className="container max-w-[1130px] mx-auto">
        <h2 className="font-semibold text-[32px]">Browse Tools</h2>
      </div>
      <div className="w-full overflow-hidden flex flex-col gap-5">
        <MarqueeRow direction="left" />
        <MarqueeRow direction="right" />
      </div>
    </section>
  );
}
