import { Project } from "@/app/utils/interface"

type SideBarProps = Partial<Project>

const SideBar = ({ name, desc, service, tag }: SideBarProps) => {
  return (
    <aside className='min-h-[calc(100svh-115px)] w-full flex items-start'>
        <div className="w-full space-y-2">
            <h3 className="text-3xl xl:text-4xl leading-none font-medium">{name}</h3>
            <p className="text-sm leading-relaxed">{desc}</p>
            <ul className="text-xs font-medium flex flex-wrap items-center gap-2 mt-4">
               <li className="bg-dark-grey/15 px-2 py-1 rounded-full">{tag}</li> 
               <li className="bg-dark-grey/15 px-2 py-1 rounded-full">{service}</li> 
            </ul>
        </div>
    </aside>
  )
}

export default SideBar
